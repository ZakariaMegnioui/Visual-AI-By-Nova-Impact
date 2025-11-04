import React, { useState } from 'react';
import { BrandColor } from '../types';
import { PlusIcon, EditIcon, TrashIcon, CheckIcon, XCloseIcon } from './icons';

interface ColorManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  colors: BrandColor[];
  onColorsChange: (colors: BrandColor[]) => void;
}

export const ColorManageModal: React.FC<ColorManageModalProps> = ({
  isOpen,
  onClose,
  colors,
  onColorsChange,
}) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAddingColor, setIsAddingColor] = useState<boolean>(false);
  const [newColorHex, setNewColorHex] = useState<string>('#000000');
  const [editColorHex, setEditColorHex] = useState<string>('');

  if (!isOpen) return null;

  const handleAddColor = () => {
    if (newColorHex.trim()) {
      const newColors = [...colors, { name: '', hex: newColorHex.trim() }];
      onColorsChange(newColors);
      setNewColorHex('#000000');
      setIsAddingColor(false);
    }
  };

  const handleEditColor = (index: number) => {
    const color = colors[index];
    setEditColorHex(color.hex);
    setEditingIndex(index);
  };

  const handleSaveEdit = () => {
    if (editingIndex !== null && editColorHex.trim()) {
      const newColors = [...colors];
      newColors[editingIndex] = { name: '', hex: editColorHex.trim() };
      onColorsChange(newColors);
      setEditingIndex(null);
      setEditColorHex('');
    }
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditColorHex('');
  };

  const handleDeleteColor = (index: number) => {
    const newColors = colors.filter((_, i) => i !== index);
    onColorsChange(newColors);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Gérer les Couleurs</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition"
            >
              <XCloseIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Add Color Section */}
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
              {!isAddingColor ? (
                <button
                  onClick={() => setIsAddingColor(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                >
                  <PlusIcon className="w-5 h-5" />
                  Ajouter une couleur
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      className="w-16 h-16 rounded border border-gray-300 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      placeholder="#000000"
                      className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                      pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleAddColor}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                      <CheckIcon className="w-4 h-4" />
                      Ajouter
                    </button>
                    <button
                      onClick={() => {
                        setIsAddingColor(false);
                        setNewColorHex('#000000');
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      <XCloseIcon className="w-4 h-4" />
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Colors List */}
            <div className="space-y-2">
              {colors.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  Aucune couleur ajoutée. Cliquez sur "Ajouter une couleur" pour commencer.
                </p>
              ) : (
                colors.map((color, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600"
                  >
                    {editingIndex === index ? (
                      <div className="flex items-center gap-3 flex-1">
                        <input
                          type="color"
                          value={editColorHex}
                          onChange={(e) => setEditColorHex(e.target.value)}
                          className="w-12 h-12 rounded border border-gray-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={editColorHex}
                          onChange={(e) => setEditColorHex(e.target.value)}
                          className="flex-1 px-3 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
                        />
                        <button
                          onClick={handleSaveEdit}
                          className="p-2 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition"
                          title="Enregistrer"
                        >
                          <CheckIcon className="w-5 h-5" />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition"
                          title="Annuler"
                        >
                          <XCloseIcon className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div
                          className="w-12 h-12 rounded-full border-2 border-gray-300 shadow-sm"
                          style={{ backgroundColor: color.hex }}
                          title={color.hex}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{color.hex}</p>
                        </div>
                        <button
                          onClick={() => handleEditColor(index)}
                          className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition"
                          title="Modifier"
                        >
                          <EditIcon className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteColor(index)}
                          className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition"
                          title="Supprimer"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

