import React from 'react';
import GlassCard from '../common/GlassCard';
import Button from '../common/Button';
import { PhoneCall, UserPlus, Star } from 'lucide-react';

const ContactsWidget = () => {
  const contacts = [
    { id: 1, name: 'Mom', relation: 'Parent', phone: '+1 234 567 8900', isPrimary: true },
    { id: 2, name: 'Alex Johnson', relation: 'Brother', phone: '+1 987 654 3210', isPrimary: false },
    { id: 3, name: 'Emma Davis', relation: 'Friend', phone: '+1 555 123 4567', isPrimary: false },
  ];

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Guardian Circle</h2>
          <p className="text-sm text-slate-500">Your trusted emergency contacts</p>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 bg-slate-100 dark:bg-slate-800">
          <UserPlus size={16} />
        </Button>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto pr-2">
        {contacts.map((contact) => (
          <div key={contact.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
                  {contact.name.charAt(0)}
                </div>
                {contact.isPrimary && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                    <Star size={8} className="text-yellow-900" fill="currentColor" />
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white">{contact.name}</h4>
                <p className="text-xs text-slate-500">{contact.relation}</p>
              </div>
            </div>
            
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary">
                 <PhoneCall size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      
      <Button variant="outline" className="w-full mt-4 text-sm border-dashed">
        Manage Contacts
      </Button>
    </GlassCard>
  );
};

export default ContactsWidget;
