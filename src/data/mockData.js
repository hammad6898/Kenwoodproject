export const stats = [
  { label: 'Emails Parsed', value: '142', change: '+12 today', up: true },
  { label: 'Drafts Pending', value: '18', change: '3 urgent', up: false },
  { label: 'Sent This Week', value: '67', change: '+8 vs last week', up: true },
  { label: 'Reply Rate', value: '34%', change: '+5% vs last week', up: true },
]

export const drafts = [
  {
    id: 1,
    to: 'sarah.johnson@techcorp.com',
    name: 'Sarah Johnson',
    subject: 'Re: Partnership Opportunity - Kenwood Programs',
    preview: 'Hi Sarah, I wanted to follow up on our conversation about the youth mentorship program partnership...',
    body: `Hi Sarah,

I wanted to follow up on our conversation about the youth mentorship program partnership. It's been a few days and I'd love to hear your thoughts.

We believe this collaboration could create meaningful impact for the community, and I'd be happy to schedule a call at your earliest convenience.

Looking forward to hearing from you.

Best regards,
Kenwood Team`,
    lastContact: '4 days ago',
    status: 'pending',
    tag: 'Partnership',
  },
  {
    id: 2,
    to: 'michael.chen@foundation.org',
    name: 'Michael Chen',
    subject: 'Re: Grant Application Follow-up',
    preview: 'Dear Michael, Following up on our grant application submitted last week for the community outreach initiative...',
    body: `Dear Michael,

Following up on our grant application submitted last week for the community outreach initiative. We are eager to learn about the next steps in the review process.

Please let us know if you need any additional documentation or information from our end.

Warm regards,
Kenwood Team`,
    lastContact: '5 days ago',
    status: 'pending',
    tag: 'Grants',
  },
  {
    id: 3,
    to: 'lisa.rodriguez@nonprofit.net',
    name: 'Lisa Rodriguez',
    subject: 'Re: Volunteer Coordination Meeting',
    preview: 'Hi Lisa, Checking in regarding our volunteer coordination meeting that was proposed for this month...',
    body: `Hi Lisa,

Checking in regarding our volunteer coordination meeting that was proposed for this month. We have a few agenda items we'd like to discuss and want to make sure we align on scheduling.

Would next Tuesday or Wednesday work for you?

Thanks,
Kenwood Team`,
    lastContact: '3 days ago',
    status: 'pending',
    tag: 'Volunteers',
  },
  {
    id: 4,
    to: 'david.park@citycouncil.gov',
    name: 'David Park',
    subject: 'Re: Community Center Proposal',
    preview: 'Dear Councilman Park, I hope this message finds you well. We wanted to revisit our proposal regarding...',
    body: `Dear Councilman Park,

I hope this message finds you well. We wanted to revisit our proposal regarding the community center expansion and gauge your office's position.

We are available to present updated plans and answer any questions at your convenience.

Respectfully,
Kenwood Team`,
    lastContact: '6 days ago',
    status: 'pending',
    tag: 'Government',
  },
  {
    id: 5,
    to: 'angela.white@donor.com',
    name: 'Angela White',
    subject: 'Re: Annual Gala Sponsorship',
    preview: 'Hi Angela, Thank you again for your interest in sponsoring our annual gala. We wanted to follow up...',
    body: `Hi Angela,

Thank you again for your interest in sponsoring our annual gala. We wanted to follow up on the sponsorship tiers we discussed and see if you had any questions.

This year's event is shaping up to be our biggest yet, and your support would mean a great deal to our community.

With gratitude,
Kenwood Team`,
    lastContact: '3 days ago',
    status: 'sent',
    tag: 'Donors',
  },
]

export const emailActivity = [
  { day: 'Mon', sent: 8, parsed: 22 },
  { day: 'Tue', sent: 14, parsed: 18 },
  { day: 'Wed', sent: 11, parsed: 30 },
  { day: 'Thu', sent: 19, parsed: 25 },
  { day: 'Fri', sent: 9, parsed: 15 },
  { day: 'Sat', sent: 3, parsed: 6 },
  { day: 'Sun', sent: 3, parsed: 8 },
]

export const replyRateData = [
  { week: 'Wk 1', rate: 22 },
  { week: 'Wk 2', rate: 27 },
  { week: 'Wk 3', rate: 29 },
  { week: 'Wk 4', rate: 34 },
]

export const tagBreakdown = [
  { name: 'Partnership', value: 32 },
  { name: 'Grants', value: 28 },
  { name: 'Donors', value: 22 },
  { name: 'Volunteers', value: 11 },
  { name: 'Government', value: 7 },
]
