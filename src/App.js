import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Zap, TrendingUp } from 'lucide-react';

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(50);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0, time: 0 });
  const [activeIndices, setActiveIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const stopRef = useRef(false);

  // Initialize array on mount
  useEffect(() => {
    generateArray();
  }, []);

  // Generate random array
  const generateArray = () => {
    const newArray = Array.from({ length: 50 }, () => 
      Math.floor(Math.random() * 400) + 50
    );
    setArray(newArray);
    setStats({ comparisons: 0, swaps: 0, time: 0 });
    setActiveIndices([]);
    setSortedIndices([]);
  };

  // Delay function for animation
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Bubble Sort Algorithm
  const bubbleSort = async (arr) => {
    const n = arr.length;
    let comps = 0, swps = 0;
    
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (stopRef.current) return;
        
        setActiveIndices([j, j + 1]);
        comps++;
        setStats(prev => ({ ...prev, comparisons: comps }));
        await delay(101 - speed);
        
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swps++;
          setStats(prev => ({ ...prev, swaps: swps }));
          setArray([...arr]);
        }
      }
      setSortedIndices(prev => [...prev, n - i - 1]);
    }
    setSortedIndices(prev => [...prev, 0]);
    setActiveIndices([]);
  };

  // Insertion Sort Algorithm
  const insertionSort = async (arr) => {
    let comps = 0, swps = 0;
    
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      
      setActiveIndices([i]);
      await delay(101 - speed);
      
      while (j >= 0) {
        if (stopRef.current) return;
        
        setActiveIndices([j, j + 1]);
        comps++;
        setStats(prev => ({ ...prev, comparisons: comps }));
        await delay(101 - speed);
        
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          swps++;
          setStats(prev => ({ ...prev, swaps: swps }));
          setArray([...arr]);
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      setArray([...arr]);
      setSortedIndices(prev => [...prev, i]);
    }
    setSortedIndices(Array.from({ length: arr.length }, (_, i) => i));
    setActiveIndices([]);
  };

  // Selection Sort Algorithm
  const selectionSort = async (arr) => {
    let comps = 0, swps = 0;
    
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      
      for (let j = i + 1; j < arr.length; j++) {
        if (stopRef.current) return;
        
        setActiveIndices([minIdx, j]);
        comps++;
        setStats(prev => ({ ...prev, comparisons: comps }));
        await delay(101 - speed);
        
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swps++;
        setStats(prev => ({ ...prev, swaps: swps }));
        setArray([...arr]);
      }
      setSortedIndices(prev => [...prev, i]);
    }
    setSortedIndices(prev => [...prev, arr.length - 1]);
    setActiveIndices([]);
  };

  // Merge Sort Algorithm
  const mergeSort = async (arr, start = 0, end = arr.length - 1) => {
    if (start >= end) return;
    
    const mid = Math.floor((start + end) / 2);
    await mergeSort(arr, start, mid);
    await mergeSort(arr, mid + 1, end);
    await merge(arr, start, mid, end);
  };

  const merge = async (arr, start, mid, end) => {
    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;
    
    while (i < left.length && j < right.length) {
      if (stopRef.current) return;
      
      setActiveIndices([k]);
      setStats(prev => ({ 
        ...prev, 
        comparisons: prev.comparisons + 1 
      }));
      await delay(101 - speed);
      
      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }
      
      setStats(prev => ({ ...prev, swaps: prev.swaps + 1 }));
      setArray([...arr]);
      k++;
    }
    
    while (i < left.length) {
      if (stopRef.current) return;
      arr[k] = left[i];
      setArray([...arr]);
      i++;
      k++;
    }
    
    while (j < right.length) {
      if (stopRef.current) return;
      arr[k] = right[j];
      setArray([...arr]);
      j++;
      k++;
    }
    
    if (start === 0 && end === arr.length - 1) {
      setSortedIndices(Array.from({ length: arr.length }, (_, i) => i));
    }
  };

  // Quick Sort Algorithm
  const quickSort = async (arr, low = 0, high = arr.length - 1) => {
    if (low < high) {
      const pi = await partition(arr, low, high);
      await quickSort(arr, low, pi - 1);
      await quickSort(arr, pi + 1, high);
    }
    
    if (low === 0 && high === arr.length - 1) {
      setSortedIndices(Array.from({ length: arr.length }, (_, i) => i));
    }
  };

  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      if (stopRef.current) return i + 1;
      
      setActiveIndices([j, high]);
      setStats(prev => ({ 
        ...prev, 
        comparisons: prev.comparisons + 1 
      }));
      await delay(101 - speed);
      
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setStats(prev => ({ ...prev, swaps: prev.swaps + 1 }));
        setArray([...arr]);
      }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setStats(prev => ({ ...prev, swaps: prev.swaps + 1 }));
    setArray([...arr]);
    return i + 1;
  };

  // Start sorting
  const startSorting = async () => {
    if (sorting) return;
    
    setSorting(true);
    stopRef.current = false;
    const startTime = Date.now();
    const arrCopy = [...array];
    
    try {
      switch (algorithm) {
        case 'bubble':
          await bubbleSort(arrCopy);
          break;
        case 'insertion':
          await insertionSort(arrCopy);
          break;
        case 'selection':
          await selectionSort(arrCopy);
          break;
        case 'merge':
          await mergeSort(arrCopy);
          break;
        case 'quick':
          await quickSort(arrCopy);
          break;
        default:
          break;
      }
      
      const endTime = Date.now();
      setStats(prev => ({ ...prev, time: endTime - startTime }));
    } catch (error) {
      console.error('Sorting error:', error);
    }
    
    setSorting(false);
  };

  // Stop sorting
  const stopSorting = () => {
    stopRef.current = true;
    setSorting(false);
  };

  // Get algorithm details
  const getAlgorithmInfo = () => {
    const info = {
      bubble: { 
        name: 'Bubble Sort', 
        complexity: 'O(n²)',
        description: 'Repeatedly swaps adjacent elements if in wrong order'
      },
      insertion: { 
        name: 'Insertion Sort', 
        complexity: 'O(n²)',
        description: 'Builds sorted array one item at a time'
      },
      selection: { 
        name: 'Selection Sort', 
        complexity: 'O(n²)',
        description: 'Selects minimum element and places it at beginning'
      },
      merge: { 
        name: 'Merge Sort', 
        complexity: 'O(n log n)',
        description: 'Divides array and merges sorted halves'
      },
      quick: { 
        name: 'Quick Sort', 
        complexity: 'O(n log n)',
        description: 'Picks pivot and partitions array around it'
      }
    };
    return info[algorithm];
  };

  const maxHeight = Math.max(...array);
  const algoInfo = getAlgorithmInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            Efficiency in Order
          </h1>
          <p className="text-purple-200 text-lg">
            A Comparative Visualization of Sorting Algorithms
          </p>
        </div>

        {/* Controls Panel */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Algorithm Selection */}
            <div>
              <label className="block text-white text-sm font-semibold mb-2">
                Select Algorithm
              </label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                disabled={sorting}
                className="w-full bg-white/20 text-white border border-white/30 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="bubble" className="text-gray-900">Bubble Sort</option>
                <option value="insertion" className="text-gray-900">Insertion Sort</option>
                <option value="selection" className="text-gray-900">Selection Sort</option>
                <option value="merge" className="text-gray-900">Merge Sort</option>
                <option value="quick" className="text-gray-900">Quick Sort</option>
              </select>
            </div>

            {/* Speed Control */}
            <div>
              <label className="block text-white text-sm font-semibold mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Animation Speed: {speed}ms
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={sorting}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={sorting ? stopSorting : startSorting}
                disabled={array.length === 0}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sorting ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Sort
                  </>
                )}
              </button>
              <button
                onClick={generateArray}
                disabled={sorting}
                className="bg-white/20 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-white/30"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Algorithm Info */}
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-400/30">
          <div className="flex items-start gap-4">
            <TrendingUp className="w-8 h-8 text-purple-300 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{algoInfo.name}</h3>
              <p className="text-purple-200 mb-2">{algoInfo.description}</p>
              <div className="inline-block bg-purple-500/30 text-purple-100 px-4 py-1 rounded-full text-sm font-mono">
                Time Complexity: {algoInfo.complexity}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Panel */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-500/20 backdrop-blur-lg rounded-xl p-5 border border-blue-400/30">
            <div className="text-blue-300 text-sm font-semibold mb-1">Comparisons</div>
            <div className="text-3xl font-bold text-white">{stats.comparisons.toLocaleString()}</div>
          </div>
          <div className="bg-green-500/20 backdrop-blur-lg rounded-xl p-5 border border-green-400/30">
            <div className="text-green-300 text-sm font-semibold mb-1">Array Swaps</div>
            <div className="text-3xl font-bold text-white">{stats.swaps.toLocaleString()}</div>
          </div>
          <div className="bg-orange-500/20 backdrop-blur-lg rounded-xl p-5 border border-orange-400/30">
            <div className="text-orange-300 text-sm font-semibold mb-1">Time Elapsed</div>
            <div className="text-3xl font-bold text-white">{stats.time}ms</div>
          </div>
        </div>

        {/* Visualization Area */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="flex items-end justify-center gap-1 h-96">
            {array.map((value, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t transition-all duration-100"
                style={{
                  height: `${(value / maxHeight) * 100}%`,
                  backgroundColor: sortedIndices.includes(idx)
                    ? '#10b981'
                    : activeIndices.includes(idx)
                    ? '#f59e0b'
                    : '#8b5cf6',
                  boxShadow: activeIndices.includes(idx)
                    ? '0 0 20px rgba(245, 158, 11, 0.6)'
                    : sortedIndices.includes(idx)
                    ? '0 0 15px rgba(16, 185, 129, 0.4)'
                    : 'none'
                }}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-purple-300 text-sm">
          <p>DAA Project: Sorting Algorithm Visualization System</p>
        </div>
      </div>
    </div>
  );
};

export default SortingVisualizer;