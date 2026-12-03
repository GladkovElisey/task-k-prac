import { IItem } from './index';
import { useState } from 'react';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draftName, setDraftName] = useState('');

    const sortedItems = [...items].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    function startEditing(item: IItem) {
        setEditingId(item.id);
        setDraftName(item.name);
    }

    function saveEdit() {
        if (editingId === null) return;

        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === editingId ? { ...item, name: draftName } : item,
            ),
        );
        setEditingId(null);
    }

    function cancelEdit() {
        setEditingId(null);
        setDraftName('');
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') saveEdit();
        if (event.key === 'Escape') cancelEdit();
    }

    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            autoFocus
                            value={draftName}
                            onChange={(event) =>
                                setDraftName(event.target.value)
                            }
                            onKeyDown={handleKeyDown}
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
