/**
 * Thinking process content renderer component
 */
"use client";
import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Brain,
  Zap,
  Target,
  Lightbulb,
} from "lucide-react";
import { ContentRendererProps } from "@/types/content";

/**
 * Renders thinking process content with step-by-step visualization
 */
export function ThinkingRenderer({ block }: ContentRendererProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!block.content.trim()) {
    return null;
  }

  // Parse thinking steps from content
  const thinkingSteps = parseThinkingSteps(block.content);

  return (
    <div className="my-4 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-xl border border-blue-200/50 dark:border-blue-700/30 backdrop-blur-sm shadow-sm">
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div className="absolute -inset-1 bg-blue-400/20 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 dark:text-blue-200">
              Thinking Process
            </h4>
            <p className="text-xs text-blue-600 dark:text-blue-400">
              {thinkingSteps.length} steps • Click to{" "}
              {isExpanded ? "collapse" : "expand"}
            </p>
          </div>
        </div>
        <div
          className={`transform transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="px-4 pb-4">
          <div className="space-y-3">
            {thinkingSteps.map((step, index) => (
              <ThinkingStep
                key={index}
                step={step}
                index={index}
                isLast={index === thinkingSteps.length - 1}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface ThinkingStepProps {
  step: ThinkingStep;
  index: number;
  isLast: boolean;
}

interface ThinkingStep {
  type: "analysis" | "planning" | "execution" | "reflection";
  title: string;
  content: string;
  duration?: string;
}

function ThinkingStep({ step, index, isLast }: ThinkingStepProps) {
  const icons = {
    analysis: Target,
    planning: Lightbulb,
    execution: Zap,
    reflection: Brain,
  };

  const colors = {
    analysis: "text-purple-600 dark:text-purple-400",
    planning: "text-amber-600 dark:text-amber-400",
    execution: "text-emerald-600 dark:text-emerald-400",
    reflection: "text-blue-600 dark:text-blue-400",
  };

  const Icon = icons[step.type] || Brain;

  return (
    <div className={`flex space-x-3 ${!isLast ? "pb-3" : ""}`}>
      <div className="flex flex-col items-center">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 shadow-sm border ${
            colors[step.type]
          } border-current/20`}
        >
          <Icon className="w-4 h-4" />
        </div>
        {!isLast && (
          <div className="w-px h-full bg-gradient-to-b from-blue-300/50 to-transparent mt-2"></div>
        )}
      </div>

      <div className="flex-1 pt-1">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {step.title}
          </span>
          {step.duration && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {step.duration}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {step.content}
        </div>
      </div>
    </div>
  );
}

function parseThinkingSteps(content: string): ThinkingStep[] {
  try {
    // 首先尝试解析JSON数组格式
    const trimmedContent = content.trim();
    
    // 检查是否是JSON数组格式
    if ((trimmedContent.startsWith('[') && trimmedContent.endsWith(']')) ||
        (trimmedContent.startsWith('```json') && trimmedContent.includes('['))) {
      
      let jsonStr = trimmedContent;
      
      // 如果包含代码块，提取JSON部分
      if (jsonStr.includes('```json')) {
        const match = jsonStr.match(/```json\s*([\s\S]*?)\s*```/);
        if (match) {
          jsonStr = match[1].trim();
        }
      }
      
      // 尝试解析JSON
      const parsed = JSON.parse(jsonStr);
      
      if (Array.isArray(parsed)) {
        return parsed.map((item, index) => ({
          type: item.type || 'analysis',
          title: item.title || `步骤 ${index + 1}`,
          content: item.content || '',
          duration: item.duration
        }));
      }
    }
    
    // 回退到旧的换行符解析
    const lines = content.split("\n").filter((line) => line.trim());
    const steps: ThinkingStep[] = [];

    let currentStep: Partial<ThinkingStep> = {};

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.startsWith("Step ") || trimmed.startsWith("###")) {
        if (currentStep.title && currentStep.content) {
          steps.push(currentStep as ThinkingStep);
        }

        const title = trimmed.replace(/^Step \d+:|^###\s*/, "").trim();
        const type = detectStepType(title);

        currentStep = { title, type, content: "" };
      } else if (currentStep.title) {
        currentStep.content = (currentStep.content || "") + trimmed + "\n";
      }
    }

    if (currentStep.title && currentStep.content) {
      steps.push(currentStep as ThinkingStep);
    }

    // Fallback to single step if no structure found
    if (steps.length === 0) {
      steps.push({
        type: "analysis",
        title: "Analysis",
        content: content,
      });
    }

    return steps;
  } catch (error) {
    console.warn('Failed to parse thinking steps as JSON, falling back to text parsing:', error);
    
    // 如果JSON解析失败，回退到文本解析
    const lines = content.split("\n").filter((line) => line.trim());
    const steps: ThinkingStep[] = [];

    let currentStep: Partial<ThinkingStep> = {};

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.startsWith("Step ") || trimmed.startsWith("###")) {
        if (currentStep.title && currentStep.content) {
          steps.push(currentStep as ThinkingStep);
        }

        const title = trimmed.replace(/^Step \d+:|^###\s*/, "").trim();
        const type = detectStepType(title);

        currentStep = { title, type, content: "" };
      } else if (currentStep.title) {
        currentStep.content = (currentStep.content || "") + trimmed + "\n";
      }
    }

    if (currentStep.title && currentStep.content) {
      steps.push(currentStep as ThinkingStep);
    }

    // 如果还是无法解析，创建单个步骤
    if (steps.length === 0) {
      steps.push({
        type: "analysis",
        title: "Analysis",
        content: content,
      });
    }

    return steps;
  }
}

function detectStepType(title: string): ThinkingStep["type"] {
  const lower = title.toLowerCase();
  if (lower.includes("plan") || lower.includes("strategy")) return "planning";
  if (lower.includes("execute") || lower.includes("perform"))
    return "execution";
  if (lower.includes("reflect") || lower.includes("review"))
    return "reflection";
  return "analysis";
}
