import { Bell, Bookmark, CalendarClock, Search, Settings, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { getSavedDashboard } from '../../lib/mock-api';

export default async function DashboardPage() {
  const data = await getSavedDashboard();

  return (
    <main className="container-shell section-padding">
      <h1 className="text-3xl font-bold text-slate-950">User dashboard</h1>
      <p className="mt-2 text-slate-600">Saved hospitals, searches, bookings, notifications, profile, and medical preferences.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {[
          ['Saved Hospitals', <Bookmark key="saved" size={18} />, data.savedHospitals.map((item) => item.name)],
          ['Saved Searches', <Search key="searches" size={18} />, data.savedSearches],
          ['Notifications', <Bell key="notes" size={18} />, data.notifications],
          ['Profile', <User key="profile" size={18} />, [data.profile.name, data.profile.email, data.profile.phone]],
          ['Medical Preferences', <Settings key="settings" size={18} />, data.preferences]
        ].map(([title, Icon, items]) => (
          <Card key={title as string}>
            <CardHeader><CardTitle className="flex items-center gap-2">{Icon}{title}</CardTitle></CardHeader>
            <CardContent className="grid gap-2">
              {(items as string[]).map((item) => <div key={item} className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">{item}</div>)}
            </CardContent>
          </Card>
        ))}
        <Card className="lg:col-span-3">
          <CardHeader><CardTitle className="flex items-center gap-2"><CalendarClock size={18} /> Booking History</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {data.bookings.map((booking) => (
              <div key={booking.id} className="grid gap-2 rounded-xl border border-slate-200 p-4 md:grid-cols-5">
                <span className="font-semibold">{booking.id}</span>
                <span>{booking.hospital}</span>
                <span>{booking.service}</span>
                <span>{booking.time}</span>
                <Badge tone={booking.status === 'Confirmed' ? 'green' : 'slate'}>{booking.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
