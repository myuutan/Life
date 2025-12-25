'use client';

import useSWRMutation from 'swr/mutation';
import useSWR from 'swr';
 
const fetcher = async (url: string) => {

  const response = await fetch(url);

  if (!response.ok) {

    const errorMessage = await response.text();

    throw new Error(`HTTP error! status: ${response.status}, message: ${errorMessage}`);

  }

  return response.json();

};
 

export default function useTasks(){

  const url = "http://localhost:8000/api/task"
  const { data, error, mutate } = useSWR<any[]>(url, fetcher);

  return {
    tasks: data, 
    isMutating: !error && !data, 
    error: error,
    mutate: mutate // データの再取得用
  };
}

