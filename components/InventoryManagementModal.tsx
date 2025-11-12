import React, { useState } from 'react';
import Modal from './Modal';
import { TrashIcon } from './icons/TrashIcon';
import { PencilIcon } from './icons/PencilIcon';

interface InventoryManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  suitTypes: string[];
  suitSizes: string[];
  shoeSizes: string[];
  onAddSuitType: (type: string) => void;
  onUpdateSuitType: (oldType: string, newType: string) => void;
  onDeleteSuitType: (type: string) => string | null;
  onAddSuitSize: (size: string) => void;
  onUpdateSuitSize: (oldSize: string, newSize: string) => void;
  onDeleteSuitSize: (size: string) => string | null;
  onAddShoeSize: (size: string) => void;
  onUpdateShoeSize: (oldSize: string, newSize: string) => void;
  onDeleteShoeSize: (size: string) => string | null;
}

interface ManagementSectionProps {
  items: string[];
  onAddItem: (item: string) => void;
  onUpdateItem: (oldItem: string, newItem: string) => void;
  onDeleteItem: (item: string) => string | null;
  placeholder: string;
}

const ManagementSection: React.FC<ManagementSectionProps> = ({ items, onAddItem, onUpdateItem, onDeleteItem, placeholder }) => {
    const [newItem, setNewItem] = useState('');
    const [editingItem, setEditingItem] = useState<{ old: string, new: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItem.trim() && !items.includes(newItem.trim())) {
            onAddItem(newItem.trim());
            setNewItem('');
            setError(null);
        } else if (items.includes(newItem.trim())) {
            setError("هذا العنصر موجود بالفعل.");
        }
    };
    
    const handleDelete = (item: string) => {
        const deleteError = onDeleteItem(item);
        if (deleteError) {
            setError(deleteError);
        } else {
            setError(null);
        }
    }

    const handleStartEdit = (item: string) => {
        setEditingItem({ old: item, new: item });
        setError(null);
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
    };

    const handleSaveEdit = () => {
        if (editingItem && editingItem.new.trim() && !items.includes(editingItem.new.trim())) {
            onUpdateItem(editingItem.old, editingItem.new);
            setEditingItem(null);
        } else if (editingItem && items.includes(editingItem.new.trim()) && editingItem.old !== editingItem.new) {
             setError("هذا العنصر موجود بالفعل.");
        } else {
             handleCancelEdit();
        }
    };


    return (
        <div>
            {error && <p className="text-sm text-red-400 mb-2">{error}</p>}
            <form onSubmit={handleAddItem} className="flex gap-2 mb-3">
                <input
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    placeholder={placeholder}
                    className="flex-grow bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                />
                <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-md transition-colors text-sm">إضافة</button>
            </form>
            <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {items.map(item => (
                    <li key={item} className="flex justify-between items-center bg-slate-700 p-2 rounded-md">
                        {editingItem?.old === item ? (
                            <input 
                                type="text"
                                value={editingItem.new}
                                onChange={(e) => setEditingItem({ ...editingItem, new: e.target.value })}
                                onBlur={handleSaveEdit}
                                onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                                autoFocus
                                className="bg-slate-600 rounded-md p-1 text-white flex-grow"
                            />
                        ) : (
                            <span className="text-slate-200">{item}</span>
                        )}
                        
                        <div className="flex items-center gap-2">
                            {editingItem?.old === item ? (
                                <>
                                    <button onClick={handleSaveEdit} className="text-green-400 hover:text-green-300">حفظ</button>
                                    <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-300">إلغاء</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => handleStartEdit(item)} className="text-blue-400 hover:text-blue-300"><PencilIcon /></button>
                                    <button onClick={() => handleDelete(item)} className="text-red-500 hover:text-red-400"><TrashIcon /></button>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const InventoryManagementModal: React.FC<InventoryManagementModalProps> = ({ isOpen, onClose, ...props }) => {
  const [activeTab, setActiveTab] = useState<'types' | 'sizes' | 'shoes'>('types');

  if (!isOpen) return null;

  const getTabClassName = (tabName: 'types' | 'sizes' | 'shoes') => {
    const base = "flex-1 text-center px-2 py-3 text-sm sm:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800";
    if (activeTab === tabName) {
      return `${base} text-cyan-400 border-b-2 border-cyan-400`;
    }
    return `${base} text-slate-400 hover:text-white border-b-2 border-transparent`;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-right">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          إدارة المخزون
        </h2>

        <div className="border-b border-slate-700 mb-6 flex">
          <button onClick={() => setActiveTab('types')} className={getTabClassName('types')}>
            أنواع البدلات
          </button>
          <button onClick={() => setActiveTab('sizes')} className={getTabClassName('sizes')}>
            قياسات البدلات
          </button>
          <button onClick={() => setActiveTab('shoes')} className={getTabClassName('shoes')}>
            قياسات الأحذية
          </button>
        </div>

        <div>
          {activeTab === 'types' && (
            <ManagementSection
              key="types-section"
              items={props.suitTypes}
              onAddItem={props.onAddSuitType}
              onUpdateItem={props.onUpdateSuitType}
              onDeleteItem={props.onDeleteSuitType}
              placeholder="أضف نوع بدلة جديد..."
            />
          )}
          {activeTab === 'sizes' && (
            <ManagementSection
              key="sizes-section"
              items={props.suitSizes}
              onAddItem={props.onAddSuitSize}
              onUpdateItem={props.onUpdateSuitSize}
              onDeleteItem={props.onDeleteSuitSize}
              placeholder="أضف قياس جديد..."
            />
          )}
           {activeTab === 'shoes' && (
            <ManagementSection
              key="shoes-section"
              items={props.shoeSizes}
              onAddItem={props.onAddShoeSize}
              onUpdateItem={props.onUpdateShoeSize}
              onDeleteItem={props.onDeleteShoeSize}
              placeholder="أضف قياس حذاء جديد..."
            />
          )}
        </div>

        <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-2 bg-slate-600 hover:bg-slate-500 rounded-md transition-colors"
          >
            إغلاق
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default InventoryManagementModal;