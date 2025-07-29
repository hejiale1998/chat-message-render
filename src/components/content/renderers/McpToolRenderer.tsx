/**
 * MCP Tool call content renderer component
 */
"use client";
import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Wrench,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Database,
  Globe,
  FileText,
  Settings,
} from "lucide-react";
import { ContentRendererProps } from "@/types/content";

/**
 * Renders MCP tool call content with comprehensive tool information and results
 */
export function McpToolRenderer({ block }: ContentRendererProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "request" | "response" | "metadata"
  >("request");

  if (!block.content.trim()) {
    return null;
  }

  const toolData = parseMcpToolData(block.content);

  return (
    <div className="my-4 bg-gradient-to-br from-emerald-50/80 to-green-50/80 dark:from-emerald-900/10 dark:to-green-900/10 rounded-xl border border-emerald-200/50 dark:border-emerald-700/30 backdrop-blur-sm shadow-sm">
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 transition-colors duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-5 h-5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <Wrench className="w-3 h-3 text-white" />
            </div>
            <div className="absolute -inset-1 bg-emerald-400/20 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h4 className="font-semibold text-emerald-800 dark:text-emerald-200">
              MCP Tool Call
            </h4>
            <div className="flex items-center space-x-3 text-xs">
              <span className="text-emerald-600 dark:text-emerald-400">
                {toolData.toolName || "Unknown Tool"}
              </span>
              <span className="text-gray-500 dark:text-gray-400">•</span>
              <span
                className={`flex items-center space-x-1 ${getStatusColor(
                  toolData.status
                )}`}
              >
                {getStatusIcon(toolData.status)}
                <span>{toolData.status}</span>
              </span>
              {toolData.duration && (
                <>
                  <span className="text-gray-500 dark:text-gray-400">•</span>
                  <span className="text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {toolData.duration}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <div
          className={`transform transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="px-4 pb-4">
          {/* Tool Info Card */}
          <div className="mb-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-emerald-200/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getToolIcon(toolData.toolType)}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {toolData.toolName}
                </span>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                v{toolData.version || "1.0.0"}
              </div>
            </div>
            {toolData.description && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {toolData.description}
              </p>
            )}
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-3 bg-white/30 dark:bg-gray-800/30 rounded-lg p-1">
            <TabButton
              active={activeTab === "request"}
              onClick={() => setActiveTab("request")}
              icon={<ArrowRight className="w-3 h-3" />}
              label="Request"
            />
            <TabButton
              active={activeTab === "response"}
              onClick={() => setActiveTab("response")}
              icon={<CheckCircle className="w-3 h-3" />}
              label="Response"
            />
            <TabButton
              active={activeTab === "metadata"}
              onClick={() => setActiveTab("metadata")}
              icon={<Settings className="w-3 h-3" />}
              label="Metadata"
            />
          </div>

          {/* Tab Content */}
          <div className="bg-white/30 dark:bg-gray-800/30 rounded-lg p-3">
            {activeTab === "request" && (
              <CodeBlock
                title="Tool Request"
                content={toolData.request}
                language="json"
              />
            )}
            {activeTab === "response" && (
              <CodeBlock
                title="Tool Response"
                content={toolData.response}
                language="json"
              />
            )}
            {activeTab === "metadata" && (
              <MetadataDisplay metadata={toolData.metadata} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function TabButton({ active, onClick, icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs rounded-md transition-all duration-200 ${
        active
          ? "bg-emerald-500 text-white shadow-sm"
          : "text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

interface CodeBlockProps {
  title: string;
  content: string;
  language: string;
}

function CodeBlock({ title, content, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
          {title}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="text-xs bg-gray-50 dark:bg-gray-900/50 rounded p-2 overflow-x-auto max-h-48">
        <code className="text-gray-700 dark:text-gray-300">{content}</code>
      </pre>
    </div>
  );
}

interface MetadataDisplayProps {
  metadata: Record<string, any>;
}

function MetadataDisplay({ metadata }: MetadataDisplayProps) {
  return (
    <div className="space-y-2">
      {Object.entries(metadata).map(([key, value]) => (
        <div key={key} className="flex justify-between text-xs">
          <span className="text-gray-600 dark:text-gray-400 capitalize">
            {key.replace(/([A-Z])/g, " $1").trim()}:
          </span>
          <span className="text-gray-700 dark:text-gray-300 font-mono">
            {String(value)}
          </span>
        </div>
      ))}
    </div>
  );
}

interface McpToolData {
  toolName: string;
  toolType: string;
  status: "success" | "error" | "pending";
  duration?: string;
  version?: string;
  description?: string;
  request: string;
  response: string;
  metadata: Record<string, any>;
}

function parseMcpToolData(content: string): McpToolData {
  try {
    // Try to parse as JSON if content is JSON
    const parsed = JSON.parse(content);
    return {
      toolName: parsed.toolName || parsed.tool || "Unknown Tool",
      toolType: parsed.toolType || "generic",
      status: parsed.status || "success",
      duration: parsed.duration,
      version: parsed.version,
      description: parsed.description,
      request: JSON.stringify(parsed.request || {}, null, 2),
      response: JSON.stringify(parsed.response || {}, null, 2),
      metadata: parsed.metadata || {},
    };
  } catch {
    // Fallback to simple parsing
    const lines = content.split("\n");
    const toolName =
      lines
        .find((l) => l.includes("Tool:"))
        ?.split(":")[1]
        ?.trim() || "Unknown Tool";

    return {
      toolName,
      toolType: "generic",
      status: "success",
      request: '{"query": "..."}',
      response: content,
      metadata: {
        timestamp: new Date().toISOString(),
        tool: toolName,
      },
    };
  }
}

function getStatusColor(status: string): string {
  switch (status) {
    case "success":
      return "text-emerald-600 dark:text-emerald-400";
    case "error":
      return "text-red-600 dark:text-red-400";
    case "pending":
      return "text-amber-600 dark:text-amber-400";
    default:
      return "text-gray-600 dark:text-gray-400";
  }
}

function getStatusIcon(status: string): React.ReactNode {
  switch (status) {
    case "success":
      return <CheckCircle className="w-3 h-3" />;
    case "error":
      return <AlertCircle className="w-3 h-3" />;
    case "pending":
      return <div className="w-3 h-3 rounded-full bg-current animate-pulse" />;
    default:
      return null;
  }
}

function getToolIcon(toolType: string): React.ReactNode {
  switch (toolType?.toLowerCase()) {
    case "database":
      return <Database className="w-4 h-4 text-emerald-600" />;
    case "web":
      return <Globe className="w-4 h-4 text-emerald-600" />;
    case "file":
      return <FileText className="w-4 h-4 text-emerald-600" />;
    default:
      return <Wrench className="w-4 h-4 text-emerald-600" />;
  }
}
