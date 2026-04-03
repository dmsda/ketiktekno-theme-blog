"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Twitter, Facebook, Linkedin, Link as LinkIcon, Send, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
  orientation?: "vertical" | "horizontal";
}

type ShareIconButtonProps = {
  children: ReactNode;
  tooltip: string;
  onClick?: () => void;
  href?: string;
};

function ShareIconButton({ children, tooltip, onClick, href }: ShareIconButtonProps) {
  const className = "text-muted-foreground hover:text-foreground transition-colors shrink-0";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={`Share to ${tooltip}`}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className} aria-label={tooltip}>
      {children}
    </button>
  );
}

export function ShareButtons({ title, url: initialUrl, orientation = "vertical" }: ShareButtonsProps) {
  const browserUrl = useSyncExternalStore(
    () => () => undefined,
    () => window.location.href,
    () => initialUrl || ""
  );
  const url = initialUrl || browserUrl;

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle} ${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
    alert("Tautan berhasil disalin!");
  };

  const containerClasses = orientation === "vertical" 
    ? "flex flex-col gap-6 items-end" 
    : "flex items-center gap-6 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden";

  return (
    <div className={containerClasses}>
      {orientation === "vertical" && (
         <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest border-b border-border pb-2 inline-block">Bagikan</span>
      )}
      {orientation === "horizontal" && (
         <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest shrink-0">Bagikan:</span>
      )}
      <ShareIconButton href={shareLinks.twitter} tooltip="Twitter"><Twitter size={22} strokeWidth={1.75} /></ShareIconButton>
      <ShareIconButton href={shareLinks.facebook} tooltip="Facebook"><Facebook size={22} strokeWidth={1.75} /></ShareIconButton>
      <ShareIconButton href={shareLinks.linkedin} tooltip="LinkedIn"><Linkedin size={22} strokeWidth={1.75} /></ShareIconButton>
      <ShareIconButton href={shareLinks.whatsapp} tooltip="WhatsApp"><MessageCircle size={22} strokeWidth={1.75} /></ShareIconButton>
      <ShareIconButton href={shareLinks.telegram} tooltip="Telegram"><Send size={22} strokeWidth={1.75} /></ShareIconButton>
      <ShareIconButton onClick={handleCopyLink} tooltip="Copy Link"><LinkIcon size={22} strokeWidth={1.75} /></ShareIconButton>
    </div>
  );
}
