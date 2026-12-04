-- SOVEREIGN v269 optional Supabase migration.
-- Existing numeric IDs and message data remain unchanged.
begin;
alter table public.chat_messages add column if not exists client_message_id uuid;
alter table public.chat_group_messages add column if not exists client_message_id uuid;
create unique index if not exists chat_messages_sender_client_v269 on public.chat_messages(sender_id,client_message_id) where client_message_id is not null;
create unique index if not exists chat_group_messages_sender_client_v269 on public.chat_group_messages(sender_id,client_message_id) where client_message_id is not null;
-- Let the uploader access their own object after the message was recalled.
drop policy if exists chat_photos_owner_read_v269 on storage.objects;
create policy chat_photos_owner_read_v269 on storage.objects for select to authenticated
using (bucket_id='chat-photos' and (storage.foldername(name))[1]=auth.uid()::text);
-- Only the uploader may remove an object, and only when their message no longer references it.
drop policy if exists chat_photos_owner_cleanup_v269 on storage.objects;
create policy chat_photos_owner_cleanup_v269 on storage.objects for delete to authenticated
using (
 bucket_id='chat-photos' and (storage.foldername(name))[1]=auth.uid()::text
 and not exists(select 1 from public.chat_messages m where m.sender_id=auth.uid() and m.body='[myplanner-image]:'||name)
 and not exists(select 1 from public.chat_group_messages m where m.sender_id=auth.uid() and m.body='[myplanner-group-image]:'||name)
);
commit;
notify pgrst, 'reload schema';
