'use client';

import { useState } from "react";
import TaskEditModal from "./taskEditModal";
import useTasks from "@/hooks/useTasks";

interface TaskProps {
  task: {
    id?: string | number;
    name: string;
    limit_dt?: string;
    completed?: boolean;
    priority?: 'high' | 'medium' | 'low';
    is_active?: boolean;
  }
}

export default function Task({ task }: TaskProps) {
  const { mutate } = useTasks();
  const [isCompleted, setIsCompleted] = useState(task.completed || false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-gradient-to-r from-pink-100 to-rose-100 text-rose-700 border-pink-300';
      case 'medium': return 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700 border-yellow-300';
      case 'low': return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-green-300';
      default: return 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border-cyan-300';
    }
  };


  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('ja-JP', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const handleSaveTask = async (updatedTask: TaskProps['task']) => {
    try {
      const response = await fetch(`http://localhost:8000/api/task/${updatedTask.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: updatedTask.name,
          limit_dt: updatedTask.limit_dt || null, // 既にYYYY-MM-DD形式
          priority: updatedTask.priority,
          completed: updatedTask.completed,
          is_active: updatedTask.is_active ?? true
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('タスク更新エラー:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
      }

      const result = await response.json();
      console.log('タスクが正常に更新されました:', result);
      
      // ローカル状態を更新
      setIsCompleted(updatedTask.completed ?? false);
      
      // タスクリストを再取得して最新の状態を反映
      mutate();
      
    } catch (error) {
      console.error('タスクの更新に失敗しました:', error);
    }
  };

  const handleDeleteTask = (taskId: string | number) => {
    // TODO: バックエンドからタスクを削除する処理
    console.log('タスクを削除:', taskId);
  };

  return (
    <div className="group hover:bg-gradient-to-r hover:from-cyan-25 hover:to-blue-25 transition-all duration-300 ease-in-out">
      <div className="p-6 flex items-center space-x-4">
        <div className="flex-shrink-0">
          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`w-7 h-7 rounded-full border-3 flex items-center justify-center transition-all duration-300 shadow-lg ${
              isCompleted 
                ? 'bg-gradient-to-br from-emerald-400 to-green-500 border-green-400 text-white transform scale-110' 
                : 'border-cyan-300 hover:border-cyan-400 group-hover:border-cyan-500 bg-white hover:bg-cyan-50'
            }`}
          >
            {isCompleted && (
              <span className="text-sm font-bold">✓</span>
            )}
          </button>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className={`text-lg font-bold truncate pr-4 transition-all duration-300 ${
              isCompleted ? 'line-through text-cyan-500' : 'text-cyan-900'
            }`}>
              {task.name}
            </h3>
            
            <div className="flex items-center space-x-3 flex-shrink-0">
              {task.priority && (
                <span className={`px-3 py-1.5 rounded-full text-sm font-bold border-2 shadow-md ${getPriorityColor(task.priority)}`}>
                  {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}
                </span>
              )}
              
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="opacity-0 group-hover:opacity-100 transition-all duration-300 px-3 py-2 hover:bg-cyan-200 bg-cyan-100 rounded-lg shadow-md hover:shadow-lg transform hover:scale-110 border border-cyan-300"
                title="タスクを編集"
              >
                <span className="text-sm font-bold text-cyan-800">編集</span>
              </button>
            </div>
          </div>
          
          {task.limit_dt && (
            <div className="mt-2 flex items-center text-sm">
              <span className="text-sm mr-2 font-bold bg-cyan-200 text-cyan-800 px-2 py-1 rounded">期限</span>
              <span className={`font-medium px-2 py-1 rounded-full ${
                new Date(task.limit_dt) < new Date() 
                  ? 'text-pink-700 bg-pink-100 border border-pink-300' 
                  : 'text-cyan-700 bg-cyan-100 border border-cyan-300'
              }`}>
                {formatDate(task.limit_dt)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 編集モーダル */}
      <TaskEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={task}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}