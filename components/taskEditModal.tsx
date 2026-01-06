'use client';

import { useState, useEffect } from "react";

interface TaskEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: {
    id?: string | number;
    name: string;
    limit_dt?: string;
    completed?: boolean;
    priority?: 'high' | 'medium' | 'low';
  } | null;
  onSave: (updatedTask: TaskEditModalProps['task']) => void;
  onDelete?: (taskId: string | number) => void;
}

export default function TaskEditModal({ isOpen, onClose, task, onSave, onDelete }: TaskEditModalProps) {
  const [name, setName] = useState('');
  const [limitDate, setLimitDate] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (task && isOpen) {
      console.log('編集モーダルにタスクを設定:', task);
      setName(task.name || '');
      // 日付のみの形式（YYYY-MM-DD）に変換
      setLimitDate(task.limit_dt ? task.limit_dt.split('T')[0] : '');
      setPriority(task.priority || 'medium');
      setCompleted(task.completed || false);
    } else if (isOpen) {
      // タスクがない場合は初期化
      setName('');
      setLimitDate('');
      setPriority('medium');
      setCompleted(false);
    }
  }, [task, isOpen]);

  const handleSave = () => {
    if (!task || !name.trim()) return;

    const updatedTask = {
      ...task,
      name: name.trim(),
      limit_dt: limitDate || undefined, // YYYY-MM-DD形式のまま送信
      priority,
      completed
    };

    onSave(updatedTask);
    onClose();
  };

  const handleDelete = () => {
    if (task && task.id && onDelete) {
      onDelete(task.id);
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !task) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md transform animate-modal-scale border-4 border-cyan-200">
        {/* ヘッダー */}
        <div className="cyan-gradient px-6 py-5 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <span className="text-white text-xl mr-3 font-bold bg-white/20 rounded-lg px-2 py-1">Edit</span>
              <span>タスクを編集</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-2 transition-all duration-200 hover:scale-110"
            >
              <span className="text-xl font-bold">×</span>
            </button>
          </div>
        </div>

        {/* 本体 */}
        <div className="p-6 space-y-6 bg-gradient-to-b from-cyan-25 to-white">
          {/* タスク名 */}
          <div>
            <label className="block text-lg font-bold text-cyan-800 mb-3 flex items-center">
              <span className="mr-2 bg-cyan-100 px-2 py-1 rounded text-sm">Name</span>
              タスク名 <span className="text-pink-400 ml-1">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-cyan-200 rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-200 bg-white shadow-md text-gray-900"
              placeholder="タスク名を入力してください"
              autoFocus
            />
          </div>

          {/* 期限日時 */}
          <div>
            <label className="block text-lg font-bold text-cyan-800 mb-3 flex items-center">
              <span className="mr-2 bg-cyan-100 px-2 py-1 rounded text-sm">Date</span>
              期限日
            </label>
            <input
              type="date"
              value={limitDate}
              onChange={(e) => setLimitDate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-cyan-200 rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-200 bg-white shadow-md text-gray-900"
            />
          </div>

          {/* 優先度 */}
          <div>
            <label className="block text-lg font-bold text-cyan-800 mb-3 flex items-center">
              <span className="mr-2 bg-cyan-100 px-2 py-1 rounded text-sm">Priority</span>
              優先度
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['high', 'medium', 'low'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setPriority(level)}
                  className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 border-2 shadow-md ${
                    priority === level
                      ? level === 'high' 
                        ? 'bg-gradient-to-r from-pink-100 to-rose-100 border-pink-300 text-rose-700 transform scale-105' 
                        : level === 'medium' 
                        ? 'bg-gradient-to-r from-yellow-100 to-amber-100 border-yellow-300 text-amber-700 transform scale-105'
                        : 'bg-gradient-to-r from-emerald-100 to-green-100 border-green-300 text-emerald-700 transform scale-105'
                      : 'bg-cyan-50 border-cyan-200 text-gray-700 hover:bg-cyan-100'
                  }`}
                >
                  {level === 'high' ? '高' : level === 'medium' ? '中' : '低'}
                </button>
              ))}
            </div>
          </div>

          {/* 完了状態 */}
          <div className="flex items-center space-x-4 bg-cyan-50 p-4 rounded-2xl border-2 border-cyan-100">
            <input
              id="completed"
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="w-6 h-6 text-cyan-600 rounded-lg border-gray-300 focus:ring-cyan-400 shadow-sm"
            />
            <label htmlFor="completed" className="text-lg font-bold text-cyan-800 cursor-pointer flex items-center">
              <span className="mr-2 bg-cyan-100 px-2 py-1 rounded text-sm">Done</span>
              完了済みとしてマーク
            </label>
          </div>
        </div>

        {/* フッター */}
        <div className="px-6 py-5 soft-cyan-bg rounded-b-3xl flex justify-between items-center border-t-2 border-cyan-100">
          {/* 削除ボタン */}
          {onDelete && (
            <button
              onClick={handleDelete}
              className="px-5 py-3 bg-gradient-to-r from-pink-400 to-red-500 hover:from-pink-500 hover:to-red-600 text-white rounded-2xl transition-all duration-200 hover:shadow-lg flex items-center space-x-2 font-bold hover:scale-105"
            >
              削除
            </button>
          )}

          <div className="flex space-x-4 ml-auto">
            {/* キャンセルボタン */}
            <button
              onClick={onClose}
              className="px-6 py-3 border-2 border-cyan-300 text-cyan-700 rounded-2xl hover:bg-cyan-100 transition-all duration-200 font-bold hover:scale-105"
            >
              キャンセル
            </button>

            {/* 保存ボタン */}
            <button
              onClick={handleSave}
              disabled={!name.trim()}
              className={`px-8 py-3 rounded-2xl transition-all duration-200 font-bold ${
                name.trim()
                  ? 'cyan-gradient text-gray-500 shadow-lg hover:shadow-xl hover:scale-105 border-2 border-cyan-300'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed border-2 border-gray-400'
              }`}
            >
              
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}