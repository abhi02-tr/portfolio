import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Pause, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';

export const AlgorithmSandbox: React.FC = () => {
  const [array, setArray] = useState<number[]>([]);
  const [comparing, setComparing] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [speed, setSpeed] = useState(55);
  const isSortingRef = useRef(false);

  const resetArray = () => {
    isSortingRef.current = false;
    setIsRunning(false);
    setComparing([]);
    setSortedIndices([]);
    setComparisons(0);
    setSwaps(0);
    const newArr: number[] = [];
    for (let i = 0; i < 20; i++) {
      newArr.push(Math.floor(Math.random() * 82) + 18);
    }
    setArray(newArr);
  };

  useEffect(() => {
    resetArray();
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const runBubbleSort = async () => {
    if (isRunning) {
      isSortingRef.current = false;
      setIsRunning(false);
      return;
    }

    setIsRunning(true);
    isSortingRef.current = true;

    const arr = [...array];
    const n = arr.length;
    let compCount = 0;
    let swapCount = 0;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isSortingRef.current) return;

        setComparing([j, j + 1]);
        compCount++;
        setComparisons(compCount);
        await sleep(110 - speed);

        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          swapCount++;
          setSwaps(swapCount);
          setArray([...arr]);
          await sleep(110 - speed);
        }
      }
      setSortedIndices((prev) => [...prev, n - i - 1]);
    }

    setComparing([]);
    setSortedIndices(Array.from({ length: n }, (_, k) => k));
    setIsRunning(false);
    isSortingRef.current = false;
  };

  return (
    <section className="py-16 md:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="05 / Interactive Demo"
            title="Sorting Algorithm Workbench"
            subtitle="A lightweight interactive demo adapted from my open-source Bubble Sort Visualizer repository."
            action={
              <Button
                href="https://github.com/abhi02-tr/bubble_sort_visulizer"
                isExternal
                variant="outline"
                size="sm"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                Source Repo
              </Button>
            }
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delayMs={60}>
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-lg overflow-hidden">
            {/* Control Strip */}
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Button
                  type="button"
                  onClick={runBubbleSort}
                  variant="primary"
                  size="sm"
                  leftIcon={
                    isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />
                  }
                >
                  {isRunning ? 'Pause' : 'Run Sort'}
                </Button>

                <Button
                  type="button"
                  onClick={resetArray}
                  variant="outline"
                  size="sm"
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                >
                  Shuffle
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--text-secondary)]">
                <label className="flex items-center gap-2.5">
                  <span className="text-[var(--text-muted)]">SPEED</span>
                  <input
                    type="range"
                    min="10"
                    max="95"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="w-24 cursor-pointer"
                    aria-label="Animation speed"
                  />
                </label>

                <div className="flex items-center gap-4">
                  <span>
                    CMP <strong className="text-[var(--text-primary)]">{comparisons}</strong>
                  </span>
                  <span>
                    SWP <strong className="text-[var(--text-primary)]">{swaps}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Bars Canvas */}
            <div
              className="p-6 sm:p-8 h-56 sm:h-64 flex items-end justify-center gap-1.5 sm:gap-2"
              aria-label="Sorting visualization bars"
            >
              {array.map((val, idx) => {
                const isComparing = comparing.includes(idx);
                const isSorted = sortedIndices.includes(idx);

                let barColor = 'bg-[var(--border-strong)]';
                if (isComparing) {
                  barColor = 'bg-[var(--accent)]';
                } else if (isSorted) {
                  barColor = 'bg-[var(--text-primary)]';
                }

                return (
                  <div
                    key={idx}
                    className="flex-1 max-w-8 flex flex-col items-center justify-end h-full"
                  >
                    <div
                      className={`w-full rounded-t-sm transition-all duration-100 ${barColor}`}
                      style={{ height: `${val}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
