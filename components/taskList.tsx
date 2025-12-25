'use client';

import { useState, useEffect } from "react";
import  useTasks from "@/hooks/useTasks";
import Task from "@/components/task";

export default function TaskList() {
  const { tasks, isMutating, error } = useTasks();
  console.log (tasks)

  if (isMutating) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="soft-cyan-bg rounded-3xl p-8 shadow-xl border border-cyan-200">
          <div className="flex items-center justify-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-cyan-200 border-t-cyan-400"></div>
            <p className="text-cyan-700 font-bold text-lg">読み込み中...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-3xl p-6 shadow-xl border-2 border-pink-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center border-2 border-pink-200">
                <span className="text-pink-500 font-bold text-lg">!</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-pink-600 font-bold text-lg">エラーが発生しました</p>
              <p className="text-pink-500 text-sm">{error.message}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="soft-cyan-bg rounded-3xl p-12 shadow-xl border-2 border-cyan-100 text-center">
          <div className="mx-auto w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-2 border-cyan-100">
            <span className="text-cyan-400 font-bold text-2xl">List</span>
          </div>
          <h3 className="text-2xl font-bold text-cyan-800 mb-3">タスクがありません</h3>
          <p className="text-cyan-700 text-lg">新しいタスクを追加してください</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-cyan-100">
        <div className="cyan-gradient px-6 py-5">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <span className="text-white text-xl mr-3 font-bold bg-white/20 rounded-lg px-2 py-1">Task</span>
            <span>タスクリスト</span>
            <span className="ml-3 bg-white/30 rounded-full px-3 py-1 text-lg font-bold shadow-inner">
              {tasks.length}
            </span>
          </h2>
        </div>
        <div className="divide-y divide-cyan-100 bg-gradient-to-b from-cyan-25 to-white">
          {tasks.map((task, index) => (
            <Task key={task.id || index} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}