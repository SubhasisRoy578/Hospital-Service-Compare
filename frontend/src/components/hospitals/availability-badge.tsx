import { Badge } from '../ui/badge';

export function AvailabilityBadge({ isOpen }: { isOpen: boolean }) {
  return <Badge tone={isOpen ? 'green' : 'red'}>{isOpen ? 'Open now' : 'Closed'}</Badge>;
}

