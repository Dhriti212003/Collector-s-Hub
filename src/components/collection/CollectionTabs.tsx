import type { CollectionId } from '../../types';

interface CollectionTabsProps {
  active: CollectionId;
  counts: Record<CollectionId, number>;
  onChange: (tab: CollectionId) => void;
}

export function CollectionTabs({ active, counts, onChange }: CollectionTabsProps) {
  const tabs = [
    { id: 'owned' as const, label: 'Owned' },
    { id: 'wishlist' as const, label: 'Wishlist' },
    { id: 'selling' as const, label: 'Selling' },
  ];

  return (
    <div className="collection-tabs" role="tablist" aria-label="Collection tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className={`collection-tabs__tab${active === tab.id ? ' is-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          <span className="collection-tabs__count">{counts[tab.id]}</span>
        </button>
      ))}
    </div>
  );
}