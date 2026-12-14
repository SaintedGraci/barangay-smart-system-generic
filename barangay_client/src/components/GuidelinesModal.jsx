import { useState } from 'react';
import {
  X,
  BookOpen,
  HelpCircle,
  CheckCircle,
  FileText,
  Users,
  ShieldCheck,
  Megaphone,
  AlertCircle,
  Archive,
  Settings,
  Search,
  ChevronRight,
  Info,
} from 'lucide-react';

const GUIDELINES_CONTENT = {
  resident: {
    title: "Resident User Guide",
    subtitle: "Learn how to use your resident account",
    sections: [
      {
        id: 'getting-started',
        title: 'Getting Started',
        icon: BookOpen,
        content: [
          {
            title: 'Welcome to Barangay Bakilid System',
            steps: [
              'Your account gives you access to barangay services online',
              'You can request documents, file complaints, and view announcements',
              'Keep your profile information up to date for faster processing',
            ]
          }
        ]
      },
      {
        id: 'profile',
        title: 'Managing Your Profile',
        icon: Users,
        content: [
          {
            title: 'How to Update Your Profile',
            steps: [
              '1. Click your profile picture in the top right corner',
              '2. Select "Edit Profile"',
              '3. Update your information (contact number, address, etc.)',
              '4. Click "Save Changes"',
            ]
          },
          {
            title: 'Changing Your Password',
            steps: [
              '1. Click your profile picture',
              '2. Select "Change Password"',
              '3. Enter your current password',
              '4. Enter your new password (minimum 8 characters)',
              '5. Confirm your new password',
            ]
          }
        ]
      },
      {
        id: 'documents',
        title: 'Requesting Documents',
        icon: FileText,
        content: [
          {
            title: 'Available Documents',
            steps: [
              'Barangay Clearance - For various purposes',
              'Certificate of Indigency - For financial assistance',
              'Certificate of Residency - Proof of residence',
              'Business Permit - For business operations',
              'Barangay ID - Official identification',
            ]
          },
          {
            title: 'How to Request a Document',
            steps: [
              '1. Go to "Request Documents" in the navigation',
              '2. Click "Request New Document"',
              '3. Select the document type you need',
              '4. Fill in the required information',
              '5. Specify the purpose (required)',
              '6. Click "Submit Request"',
              '7. Wait for approval and processing',
            ]
          },
          {
            title: 'Tracking Your Request',
            steps: [
              'Pending - Your request is being reviewed',
              'Processing - Your document is being prepared',
              'Ready for Release - Your document is ready for pickup',
              'Claimed - You have picked up your document',
              'Rejected - Your request was denied (check remarks)',
            ]
          },
          {
            title: 'Picking Up Your Document',
            steps: [
              '1. Wait for status to change to "Ready for Release"',
              '2. You may receive an email notification',
              '3. Visit the barangay office during office hours',
              '4. Bring a valid ID',
              '5. Present your request ID or name',
            ]
          }
        ]
      },
      {
        id: 'complaints',
        title: 'Filing Complaints',
        icon: AlertCircle,
        content: [
          {
            title: 'How to File a Complaint',
            steps: [
              '1. Go to "Complaints" in the navigation',
              '2. Click "File New Complaint"',
              '3. Enter a clear subject/title',
              '4. Describe the issue in detail',
              '5. Select priority level (Low/Medium/High/Urgent)',
              '6. Add location if relevant',
              '7. Click "Submit Complaint"',
            ]
          },
          {
            title: 'Complaint Status',
            steps: [
              'Pending - Waiting for review',
              'Investigating - Being looked into',
              'Resolved - Issue has been addressed',
            ]
          },
          {
            title: 'Tips for Filing Complaints',
            steps: [
              'Be specific and provide details',
              'Include dates and times if applicable',
              'Be respectful in your language',
              'Check back regularly for updates',
            ]
          }
        ]
      },
      {
        id: 'announcements',
        title: 'Viewing Announcements',
        icon: Megaphone,
        content: [
          {
            title: 'How to View Announcements',
            steps: [
              '1. Go to "Announcements" in the navigation',
              '2. Scroll through the latest updates',
              '3. Click "Read More" to see full details',
              '4. Check regularly for important updates',
            ]
          },
          {
            title: 'Announcement Categories',
            steps: [
              'General - General barangay information',
              'Event - Upcoming barangay events',
              'Emergency - Urgent announcements',
              'Health - Health-related updates',
              'Infrastructure - Projects and improvements',
            ]
          }
        ]
      },
      {
        id: 'tips',
        title: 'Quick Tips',
        icon: HelpCircle,
        content: [
          {
            title: 'Common Questions',
            steps: [
              'Q: How long does document processing take?',
              'A: Usually 2-3 business days, but may vary by document type',
              '',
              'Q: Can I cancel a request?',
              'A: Yes, only if status is still "Pending"',
              '',
              'Q: What are the office hours?',
              'A: Monday-Friday, 8:00 AM - 5:00 PM',
              '',
              'Q: Do I need to pay for documents?',
              'A: Some documents have minimal fees. Check with the office.',
            ]
          }
        ]
      }
    ]
  },
  admin: {
    title: "Admin User Guide",
    subtitle: "Complete guide for system administrators",
    sections: [
      {
        id: 'overview',
        title: 'Admin Dashboard Overview',
        icon: BookOpen,
        content: [
          {
            title: 'Your Responsibilities',
            steps: [
              'Manage all document requests and complaints',
              'Approve or reject resident verifications',
              'Create and manage announcements',
              'Monitor system logs and analytics',
              'Manage user accounts and permissions',
              'Archive and restore documents',
            ]
          }
        ]
      },
      {
        id: 'requests',
        title: 'Managing Document Requests',
        icon: FileText,
        content: [
          {
            title: 'Processing Requests',
            steps: [
              '1. Go to "Requests" tab',
              '2. Click on a request to view details',
              '3. Review resident information',
              '4. Update status as needed:',
              '   - Pending → Processing (when you start)',
              '   - Processing → Ready for Release (when done)',
              '   - Ready for Release → Claimed (when picked up)',
              '5. Optionally send email notification',
            ]
          },
          {
            title: 'Archiving Documents',
            steps: [
              '1. Change request status to "Claimed"',
              '2. In the request modal, click "Archive Document"',
              '3. Document moves to Archives tab',
              '4. Archives are searchable and restorable',
            ]
          },
          {
            title: 'Using Archives',
            steps: [
              '1. Go to "Archives" tab',
              '2. Search by resident name',
              '3. Filter by document type or date',
              '4. Click archive to view details',
              '5. Click "Restore to Active" if needed',
            ]
          }
        ]
      },
      {
        id: 'verifications',
        title: 'Resident Verifications',
        icon: ShieldCheck,
        content: [
          {
            title: 'Approving New Residents',
            steps: [
              '1. Go to "Verifications" tab',
              '2. Click on a pending verification',
              '3. Review uploaded documents:',
              '   - Valid ID',
              '   - Proof of Residency',
              '   - Selfie verification',
              '4. Click privacy shield icon to unblur documents',
              '5. Verify information matches',
              '6. Click "Approve" or "Reject"',
              '7. If rejecting, provide a clear reason',
            ]
          },
          {
            title: 'Verification Best Practices',
            steps: [
              'Check that ID is clear and readable',
              'Verify selfie matches ID photo',
              'Confirm address is within Barangay Bakilid',
              'Look for signs of document tampering',
              'Reject if information is inconsistent',
            ]
          }
        ]
      },
      {
        id: 'announcements',
        title: 'Creating Announcements',
        icon: Megaphone,
        content: [
          {
            title: 'How to Create an Announcement',
            steps: [
              '1. Go to "Announcements" tab',
              '2. Click "Create Announcement"',
              '3. Enter a clear title',
              '4. Write detailed description',
              '5. Select category (General/Event/Emergency/etc.)',
              '6. Upload an image (optional)',
              '7. Set status (Active/Inactive)',
              '8. Click "Save Announcement"',
            ]
          },
          {
            title: 'Managing Announcements',
            steps: [
              'Edit - Click pencil icon to modify',
              'Pin - Click pin icon to keep at top',
              'Archive - Move to archived section',
              'Delete - Permanently remove',
            ]
          }
        ]
      },
      {
        id: 'users',
        title: 'User Management',
        icon: Users,
        content: [
          {
            title: 'Managing User Accounts',
            steps: [
              '1. Go to "User Management" tab',
              '2. View all users and their roles',
              '3. Search for specific users',
              '4. Click user to view details',
              '5. Update roles or permissions',
              '6. Deactivate accounts if needed',
            ]
          }
        ]
      },
      {
        id: 'logs',
        title: 'System Logs',
        icon: Settings,
        content: [
          {
            title: 'Monitoring System Activity',
            steps: [
              '1. Go to "System Logs" tab',
              '2. View recent system events',
              '3. Filter by log level (Error/Warn/Info)',
              '4. Search for specific events',
              '5. Select different log files',
              '6. Enable auto-refresh for real-time monitoring',
            ]
          }
        ]
      }
    ]
  },
  secretary: {
    title: "Secretary User Guide",
    subtitle: "Guide for barangay secretaries",
    sections: [
      {
        id: 'overview',
        title: 'Secretary Dashboard Overview',
        icon: BookOpen,
        content: [
          {
            title: 'Your Responsibilities',
            steps: [
              'Process document requests',
              'Manage complaints',
              'Approve resident verifications',
              'Create and manage announcements',
              'View analytics and reports',
            ]
          }
        ]
      },
      {
        id: 'requests',
        title: 'Processing Requests',
        icon: FileText,
        content: [
          {
            title: 'Workflow',
            steps: [
              '1. Review pending requests daily',
              '2. Update status as you process documents',
              '3. Send email notifications for ready documents',
              '4. Mark as "Claimed" when resident picks up',
              '5. Archive claimed documents',
            ]
          }
        ]
      },
      {
        id: 'verifications',
        title: 'Verifying Residents',
        icon: ShieldCheck,
        content: [
          {
            title: 'Verification Process',
            steps: [
              '1. Check "Verifications" tab regularly',
              '2. Review documents carefully',
              '3. Approve legitimate residents',
              '4. Reject suspicious registrations',
              '5. Provide rejection reasons',
            ]
          }
        ]
      }
    ]
  },
  captain: {
    title: "Barangay Captain Guide",
    subtitle: "Leadership and oversight tools",
    sections: [
      {
        id: 'overview',
        title: 'Captain Dashboard',
        icon: BookOpen,
        content: [
          {
            title: 'Leadership Functions',
            steps: [
              'Overview of all barangay activities',
              'Access to analytics and reports',
              'Management of requests and complaints',
              'Announcement creation and approval',
              'Archive management with restore capability',
            ]
          }
        ]
      },
      {
        id: 'analytics',
        title: 'Viewing Analytics',
        icon: ShieldCheck,
        content: [
          {
            title: 'Understanding Reports',
            steps: [
              '1. Go to "Analytics" tab',
              '2. View document request trends',
              '3. Monitor complaint statistics',
              '4. Track resident registration growth',
              '5. Export reports as needed',
            ]
          }
        ]
      },
      {
        id: 'archives',
        title: 'Archive Management',
        icon: Archive,
        content: [
          {
            title: 'Restoring Documents',
            steps: [
              '1. Go to "Archives" tab',
              '2. Search for archived document',
              '3. Review document details',
              '4. Click "Restore to Active" if needed',
              '5. Document returns to active requests',
            ]
          }
        ]
      }
    ]
  },
  staff: {
    title: "Staff User Guide",
    subtitle: "Daily operations and document processing",
    sections: [
      {
        id: 'overview',
        title: 'Staff Dashboard',
        icon: BookOpen,
        content: [
          {
            title: 'Your Responsibilities',
            steps: [
              'Process document requests',
              'Handle resident complaints',
              'Verify new resident registrations',
              'View archived documents',
            ]
          }
        ]
      },
      {
        id: 'requests',
        title: 'Processing Documents',
        icon: FileText,
        content: [
          {
            title: 'Daily Workflow',
            steps: [
              '1. Check "Requests" tab for pending items',
              '2. Update status as you work on documents',
              '3. Move to "Ready for Release" when done',
              '4. Notify residents when ready',
              '5. Mark as "Claimed" after pickup',
              '6. Archive completed documents',
            ]
          }
        ]
      }
    ]
  }
};

export default function GuidelinesModal({ isOpen, onClose, userRole = 'resident' }) {
  const [activeSection, setActiveSection] = useState(null);
  
  if (!isOpen) return null;

  const guidelines = GUIDELINES_CONTENT[userRole] || GUIDELINES_CONTENT.resident;
  const currentSection = activeSection 
    ? guidelines.sections.find(s => s.id === activeSection)
    : null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{guidelines.title}</h3>
              <p className="mt-0.5 text-sm text-blue-100">{guidelines.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Close guidelines"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex max-h-[calc(90vh-92px)]">
          {/* Sidebar Navigation */}
          <div className="w-72 border-r border-slate-200 bg-slate-50 overflow-y-auto">
            <div className="p-4 space-y-1">
              {guidelines.sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 text-left transition ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="flex-1 text-sm font-semibold">{section.title}</span>
                    <ChevronRight className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {!currentSection ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <BookOpen className="h-10 w-10" />
                </div>
                <h4 className="mt-6 text-xl font-bold text-slate-900">Welcome to the User Guide</h4>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Select a topic from the left sidebar to view detailed instructions and tips.
                </p>
                <div className="mt-8 grid gap-3 text-left max-w-lg">
                  <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Quick Navigation</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Click any section to see step-by-step guides and helpful tips
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <Search className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Find What You Need</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Browse through categories to find answers to your questions
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {currentSection.content.map((item, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      {item.steps.map((step, stepIdx) => (
                        <div key={stepIdx} className="flex items-start gap-3">
                          {step.trim() === '' ? (
                            <div className="py-1" /> // Empty line spacing
                          ) : step.startsWith('Q:') || step.startsWith('A:') ? (
                            <p className="text-sm text-slate-700 leading-relaxed">
                              <span className="font-bold">{step.split(':')[0]}:</span>
                              {step.substring(step.indexOf(':') + 1)}
                            </p>
                          ) : step.match(/^\d+\./) ? (
                            <>
                              <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <p className="flex-1 text-sm text-slate-700 leading-relaxed">{step}</p>
                            </>
                          ) : (
                            <>
                              <div className="h-1.5 w-1.5 rounded-full bg-slate-400 flex-shrink-0 mt-2" />
                              <p className="flex-1 text-sm text-slate-700 leading-relaxed">{step}</p>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
