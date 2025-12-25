
'use client';

import { useState } from "react";
import useTasks from "@/hooks/useTasks";

export default function InputTask() {
  const { mutate } = useTasks();
  const [task, setTask] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!task.trim() || isLoading) return;

    setIsLoading(true);
    
    try {
      const today = new Date();
      // YYYY-MM-DD形式で日付を作成
      const limitDate = today.toISOString().split('T')[0]; // 2025-01-18形式
      
      const taskData = {
        name: task.trim(),
        limit_dt: limitDate,
        is_active: true
      };

      console.log('送信するタスクデータ:', taskData);

      const response = await fetch('http://localhost:8000/api/task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.log('API エラーレスポンス:', errorText);
        console.log('送信したデータ:', taskData);
        throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
      }

      const result = await response.json();
      console.log('タスクが正常に追加されました:', result);
      
      // 成功したら入力フィールドをクリアし、タスクリストを更新
      setTask('');
      mutate(); // タスクリストを再取得
      
    } catch (error) {
      console.error('タスクの追加に失敗しました:', error);
      // TODO: ユーザーにエラーメッセージを表示
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative transition-all duration-300 ${isFocused ? 'transform scale-105' : ''}`}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`w-full px-6 py-5 pr-20 text-xl font-medium rounded-3xl border-3 transition-all duration-300 shadow-xl focus:shadow-2xl focus:outline-none ${
              isFocused 
                ? 'border-cyan-300 bg-cyan-25 shadow-cyan-100' 
                : 'border-cyan-200 hover:border-cyan-300 bg-white'
            }`}
            type="text"
            placeholder="新しいタスクを入力してください"
          />
          
          <button
            type="submit"
            disabled={!task.trim() || isLoading}
            className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-3 rounded-2xl transition-all duration-300 ${
              task.trim() && !isLoading
                ? 'cyan-gradient text-white shadow-lg hover:shadow-xl hover:scale-110 border-2 border-cyan-300'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed border-2 border-gray-300'
            }`}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
            ) : (
              <span className="text-xl font-bold">+</span>
            )}
          </button>
        </div>
        
        {isFocused && (
          <div className="mt-3 text-base text-cyan-700 animate-fade-in text-center font-medium">
            <span className="bg-cyan-50 px-4 py-2 rounded-full border border-cyan-100 shadow-sm">
              {isLoading ? 'タスクを追加中...' : 'Enterキーまたは+ボタンでタスクを追加'}
            </span>
          </div>
        )}
      </form>
    </div>
  )
}