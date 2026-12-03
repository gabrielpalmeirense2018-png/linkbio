import { WhatsAppButton } from './WhatsAppButton';

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white px-4 pt-3 shadow-bar md:hidden" style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}>
      <WhatsAppButton location="mobile_bar" fullWidth className="min-h-[52px]" />
    </div>
  );
}
