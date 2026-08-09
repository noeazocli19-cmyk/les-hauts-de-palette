"use client";

import * as React from "react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Mail,
  Phone,
  Trash2,
  Archive,
  ArchiveRestore,
  MailOpen,
  Mail as MailIcon,
  Inbox,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import type { Message } from "@/components/admin/types";

interface MessagesResponse {
  ok: boolean;
  error?: string;
  messages: Message[];
}

function relativeDate(iso: string): string {
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: true, locale: fr });
  } catch {
    return iso;
  }
}

export default function AdminMessagesPage() {
  const [tab, setTab] = React.useState<"inbox" | "archived">("inbox");
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<Message | null>(null);

  const fetchMessages = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/messages?archived=${tab === "archived"}`,
        { cache: "no-store" }
      );
      const data = (await res.json().catch(() => null)) as MessagesResponse | null;
      if (data) {
        setMessages(data.messages ?? []);
        if (!data.ok && data.error) setError(data.error);
      } else {
        setMessages([]);
      }
    } catch {
      setError("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }, [tab]);

  React.useEffect(() => {
    void fetchMessages();
  }, [fetchMessages]);

  // Marque un message lu quand on l'ouvre.
  React.useEffect(() => {
    if (!selected) return;
    if (!selected.read) {
      void patchMessage(selected.id, { read: true });
    }
  }, [selected?.id]);

  const patchMessage = async (
    id: string,
    patch: { read?: boolean; archived?: boolean }
  ) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string; message?: Message }
        | null;
      if (data?.ok) {
        // Met à jour localement + selected.
        setMessages((list) =>
          list.map((m) => (m.id === id && data.message ? data.message : m))
        );
        setSelected((cur) =>
          cur && cur.id === id && data.message ? data.message : cur
        );
        // Si on archive / restaure, on recharge la liste filtrée.
        if (patch.archived !== undefined) {
          await fetchMessages();
        }
      } else {
        toast.error(data?.error ?? "Échec de la mise à jour.");
      }
    } catch {
      toast.error("Erreur réseau.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;
      if (data?.ok) {
        toast.success("Message supprimé.");
        if (selected?.id === id) setSelected(null);
        await fetchMessages();
      } else {
        toast.error(data?.error ?? "Échec de la suppression.");
      }
    } catch {
      toast.error("Erreur réseau.");
    }
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Messages reçus
        </h1>
        <p className="text-sm text-muted-foreground">
          {tab === "inbox" ? (
            <>
              {loading
                ? "Chargement…"
                : `${unreadCount} non lu${unreadCount > 1 ? "s" : ""} sur ${messages.length} message${messages.length > 1 ? "s" : ""}.`}
            </>
          ) : (
            `${messages.length} message${messages.length > 1 ? "s archivé" : " archivé"}${messages.length > 1 ? "s" : ""}.`
          )}
        </p>
      </div>

      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as "inbox" | "archived")}
      >
        <TabsList>
          <TabsTrigger value="inbox" className="gap-2">
            <Inbox className="h-4 w-4" />
            Boîte de réception
            {unreadCount > 0 && tab === "inbox" && (
              <Badge className="ml-1 bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)]">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="archived" className="gap-2">
            <Archive className="h-4 w-4" />
            Archivés
          </TabsTrigger>
        </TabsList>

        <TabsContent value={tab} className="mt-4 space-y-3">
          {error && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Base de données non configurée — les messages ne peuvent pas être chargés.
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Chargement des messages…
            </div>
          ) : messages.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
              <MailIcon className="mx-auto h-8 w-8 text-muted-foreground/40" />
              <p className="mt-3 text-sm text-muted-foreground">
                {tab === "inbox"
                  ? "Aucun message pour le moment."
                  : "Aucun message archivé."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((m) => (
                <Card
                  key={m.id}
                  className={`cursor-pointer border-border/80 transition-shadow hover:shadow-md ${
                    !m.read ? "bg-card ring-1 ring-[oklch(0.68_0.16_45)]/30" : "bg-card"
                  }`}
                  onClick={() => setSelected(m)}
                >
                  <CardContent className="flex items-start gap-3 p-4">
                    {/* Dot unread */}
                    <div className="mt-1 flex w-2 shrink-0 justify-center">
                      {!m.read && (
                        <span className="h-2 w-2 rounded-full bg-[oklch(0.68_0.16_45)]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span
                          className={`truncate text-sm ${
                            !m.read
                              ? "font-semibold text-foreground"
                              : "font-medium text-foreground"
                          }`}
                        >
                          {m.name}
                        </span>
                        <a
                          href={`mailto:${m.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs text-muted-foreground hover:text-[oklch(0.55_0.16_45)] hover:underline"
                        >
                          {m.email}
                        </a>
                        {m.phone && (
                          <a
                            href={`tel:${m.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs text-muted-foreground hover:text-[oklch(0.55_0.16_45)] hover:underline"
                          >
                            {m.phone}
                          </a>
                        )}
                        {m.project && (
                          <Badge variant="secondary" className="text-[10px] font-normal">
                            {m.project}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {m.message}
                      </p>
                      <p className="mt-1.5 text-xs text-muted-foreground/70">
                        {relativeDate(m.createdAt)}
                      </p>
                    </div>

                    {/* Actions */}
                    <div
                      className="flex shrink-0 items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground"
                        onClick={() =>
                          patchMessage(m.id, { read: !m.read })
                        }
                        title={m.read ? "Marquer non lu" : "Marquer lu"}
                        aria-label={m.read ? "Marquer non lu" : "Marquer lu"}
                      >
                        {m.read ? (
                          <MailOpen className="h-4 w-4" />
                        ) : (
                          <MailIcon className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground"
                        onClick={() =>
                          patchMessage(m.id, { archived: !m.archived })
                        }
                        title={
                          m.archived ? "Restaurer" : "Archiver"
                        }
                        aria-label={m.archived ? "Restaurer" : "Archiver"}
                      >
                        {m.archived ? (
                          <ArchiveRestore className="h-4 w-4" />
                        ) : (
                          <Archive className="h-4 w-4" />
                        )}
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            aria-label="Supprimer"
                            title="Supprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Supprimer ce message ?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Le message de {m.name} sera définitivement supprimé.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(m.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Supprimer
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Lecture détaillée */}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(o) => !o && setSelected(null)}
      >
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-[oklch(0.68_0.16_45)]" />
                  Message de {selected.name}
                </DialogTitle>
                <DialogDescription>
                  {relativeDate(selected.createdAt)}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-1 gap-2 rounded-md bg-muted/50 p-3">
                  <div>
                    <span className="text-xs font-medium uppercase text-muted-foreground">
                      Email
                    </span>
                    <a
                      href={`mailto:${selected.email}`}
                      className="block text-foreground hover:text-[oklch(0.55_0.16_45)] hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  {selected.phone && (
                    <div>
                      <span className="text-xs font-medium uppercase text-muted-foreground">
                        Téléphone
                      </span>
                      <a
                        href={`tel:${selected.phone}`}
                        className="flex items-center gap-1.5 text-foreground hover:text-[oklch(0.55_0.16_45)] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {selected.phone}
                      </a>
                    </div>
                  )}
                  {selected.project && (
                    <div>
                      <span className="text-xs font-medium uppercase text-muted-foreground">
                        Sujet
                      </span>
                      <p className="text-foreground">{selected.project}</p>
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-xs font-medium uppercase text-muted-foreground">
                    Message
                  </span>
                  <p className="mt-1 whitespace-pre-wrap text-foreground">
                    {selected.message}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
                <Button asChild variant="outline" size="sm">
                  <a href={`mailto:${selected.email}`}>
                    <Mail className="h-4 w-4" />
                    Répondre
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    patchMessage(selected.id, { archived: !selected.archived })
                  }
                >
                  {selected.archived ? (
                    <>
                      <ArchiveRestore className="h-4 w-4" />
                      Restaurer
                    </>
                  ) : (
                    <>
                      <Archive className="h-4 w-4" />
                      Archiver
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
