import { BarChart3, Building2, ClipboardCheck, DollarSign, FileText, ShieldCheck, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { getAdminMetrics } from '../../lib/mock-api';

export default async function AdminPage() {
  const metrics = await getAdminMetrics();
  const cards = [
    ['Hospital Management', <Building2 key="hospital" size={20} className="text-sky-600" />, metrics.hospitals],
    ['Users', <Users key="users" size={20} className="text-sky-600" />, metrics.users],
    ['Bookings', <ClipboardCheck key="bookings" size={20} className="text-sky-600" />, metrics.bookings],
    ['Pricing', <DollarSign key="pricing" size={20} className="text-sky-600" />, metrics.revenue],
    ['Analytics', <BarChart3 key="analytics" size={20} className="text-sky-600" />, 'Live'],
    ['Hospital Verification', <ShieldCheck key="verification" size={20} className="text-sky-600" />, metrics.pendingVerification]
  ];

  return (
    <main className="container-shell section-padding">
      <h1 className="text-3xl font-bold text-slate-950">Admin dashboard</h1>
      <p className="mt-2 text-slate-600">Operational view for hospitals, users, bookings, pricing, analytics, reports, and verification.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([title, Icon, value]) => (
          <Card key={title as string}>
            <CardContent className="pt-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">{title}</p>
                {Icon}
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-950">{String(value)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle className="flex items-center gap-2"><FileText size={18} /> Reports</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {metrics.reports.map((report) => <div key={report} className="rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-700">{report}</div>)}
        </CardContent>
      </Card>
    </main>
  );
}
