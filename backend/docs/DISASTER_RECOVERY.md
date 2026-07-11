# Disaster Recovery Plan

If something breaks:

1. Switch traffic to the blue or green copy that still works.
2. Restore PostgreSQL from the latest backup.
3. Restore Redis only if waiting lists need recovery.
4. Check payment records against Stripe and PayPal.
5. Review logs to find the cause.

Backups should run every hour for important tables.

