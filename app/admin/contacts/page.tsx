'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Calendar, Eye, Trash2 } from 'lucide-react';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contact');
      const data = await response.json();
      setContacts(data ?? []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      // Note: You'd need to implement DELETE endpoint in the API
      setContacts(contacts?.filter((c) => c?.id !== id) ?? []);
      if (selectedContact?.id === id) {
        setSelectedContact(null);
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Contact Messages</h1>
        <p className="text-muted-foreground">View and manage contact form submissions</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-secondary/50 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : contacts?.length === 0 ? (
        <div className="text-center py-20 bg-secondary/50 rounded-lg border border-border">
          <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No contact messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Messages List */}
          <div className="space-y-4">
            {contacts?.map((contact, index) => (
              <motion.div
                key={contact?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedContact(contact)}
                className={`bg-secondary/50 border rounded-lg p-6 cursor-pointer hover:border-primary transition-all ${
                  selectedContact?.id === contact?.id ? 'border-primary' : 'border-border'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{contact?.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{contact?.email}</p>
                    {contact?.subject && (
                      <p className="text-sm font-medium mb-2">{contact.subject}</p>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      contact?.status === 'new'
                        ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                        : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                    }`}
                  >
                    {contact?.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{contact?.message}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(contact?.createdAt ?? '')?.toLocaleString()}</span>
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleDelete(contact?.id ?? '');
                    }}
                    className="p-1 hover:bg-destructive/10 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Detail */}
          <div className="lg:sticky lg:top-8 h-fit">
            {selectedContact ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-secondary/50 border border-border rounded-lg p-6"
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">{selectedContact?.name}</h2>
                  <a
                    href={`mailto:${selectedContact?.email}`}
                    className="text-primary hover:underline flex items-center space-x-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{selectedContact?.email}</span>
                  </a>
                </div>

                {selectedContact?.subject && (
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Subject</h3>
                    <p className="font-medium">{selectedContact.subject}</p>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">Message</h3>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <p className="whitespace-pre-wrap">{selectedContact?.message}</p>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  <p className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Received: {new Date(selectedContact?.createdAt ?? '')?.toLocaleString()}</span>
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="bg-secondary/50 border border-border rounded-lg p-12 text-center">
                <Eye className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Select a message to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
