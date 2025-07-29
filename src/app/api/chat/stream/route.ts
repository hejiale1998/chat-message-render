/**
 * Demo SSE endpoint for testing the chat interface
 * This simulates the expected SSE message format
 */

import { NextRequest } from "next/server";

/**
 * Demo chart data for testing
 */
const DEMO_CHART_DATA = {
  type: "line",
  title: "Sample Sales Data",
  description: "Monthly sales performance over the last 6 months",
  data: [
    { month: "Jan", sales: 4000, target: 3500 },
    { month: "Feb", sales: 3000, target: 3500 },
    { month: "Mar", sales: 5000, target: 3500 },
    { month: "Apr", sales: 4500, target: 3500 },
    { month: "May", sales: 6000, target: 3500 },
    { month: "Jun", sales: 5500, target: 3500 },
  ],
  xKey: "month",
  yKey: "sales",
};

const DEMO_CHART_DATA_BAR = {
  type: "bar",
  title: "Product Category Sales",
  description: "Sales distribution across product categories",
  data: [
    { category: "Electronics", revenue: 45000, units: 150 },
    { category: "Clothing", revenue: 32000, units: 400 },
    { category: "Home & Garden", revenue: 28000, units: 200 },
    { category: "Sports", revenue: 22000, units: 180 },
    { category: "Books", revenue: 15000, units: 500 },
  ],
  xKey: "category",
  yKey: "revenue",
};

const DEMO_CHART_DATA_PIE = {
  type: "pie",
  title: "Market Share Distribution",
  description: "Market share by company",
  data: [
    { name: "Company A", value: 35 },
    { name: "Company B", value: 25 },
    { name: "Company C", value: 20 },
    { name: "Company D", value: 15 },
    { name: "Others", value: 5 },
  ],
};

const DEMO_TABLE_DATA = {
  title: "Employee Performance Report",
  description: "Q3 2024 performance metrics",
  headers: ["Employee", "Department", "Sales", "Target", "Achievement"],
  rows: [
    ["Alice Johnson", "Sales", "$85,000", "$80,000", "106%"],
    ["Bob Smith", "Sales", "$92,000", "$85,000", "108%"],
    ["Carol Davis", "Marketing", "$78,000", "$75,000", "104%"],
    ["David Wilson", "Sales", "$88,000", "$90,000", "98%"],
    ["Eva Brown", "Tech", "$95,000", "$85,000", "112%"],
  ],
};
/**
 * Demo content scenarios
 */
const content = [
  "# Interactive Dashboard Demo\n\n",
  "Welcome to the interactive dashboard!\n\n",
  "## Executive Summary\n",
  "**Q3 Performance Highlights**\n\n",
  "- **Total Revenue**: $550,000 (12% above target)\n",
  "- **New Customers**: 1,250 (+28% vs Q2)\n",
  "- **Average Deal Size**: $8,500 (+15% growth)\n\n",
  "## Key Visualizations\n\n",
  "### Revenue Trends\n",
  "[CONTENT_START_CHART]",
  JSON.stringify(DEMO_CHART_DATA, null, 2),
  "[CONTENT_END_CHART]",
  "\n\n### Category Performance\n",
  "[CONTENT_START_CHART]",
  JSON.stringify(DEMO_CHART_DATA_BAR, null, 2),
  "[CONTENT_END_CHART]",
  "\n\n### Market Position\n",
  "[CONTENT_START_CHART]",
  JSON.stringify(DEMO_CHART_DATA_PIE, null, 2),
  "[CONTENT_END_CHART]",
  "\n\n## Detailed Breakdown\n",
  "### Employee Performance Table\n",
  "[CONTENT_START_TABLE]",
  JSON.stringify(DEMO_TABLE_DATA, null, 2),
  "[CONTENT_END_TABLE]",
  "\n\n### Code for Analysis\n",
  "[CONTENT_START_CODE]",
  '# Python script for Q3 analysis\nimport pandas as pd\nimport numpy as np\n\n# Load Q3 data\nq3_data = pd.read_csv("q3_sales.csv")\n\n# Calculate key metrics\ntotal_revenue = q3_data["revenue"].sum()\navg_deal_size = q3_data["deal_size"].mean()\ngrowth_rate = ((total_revenue - q2_revenue) / q2_revenue) * 100\n\nprint(f"Q3 Revenue: ${total_revenue:,.0f}")\nprint(f"Growth Rate: {growth_rate:.1f}%")\nprint(f"Avg Deal Size: ${avg_deal_size:,.0f}")',
  "[CONTENT_END_CODE]",
  "\n\n### 四步骤思维链演示\n",
  "让我为您展示一个使用JSON数组格式的完整四步骤思维过程：\n\n",
  "## 思维链数据（JSON数组格式）\n",
  "[CONTENT_START_THINKING]",
  JSON.stringify(
    [
      {
        step: 1,
        type: "analysis",
        title: "问题分析",
        content:
          "正在分析用户的需求：用户想要美化MCP调用组件和思维链样式，要求现代化、交互性强的设计，需要展示清晰的思考步骤。当前挑战：如何在现有架构中集成新组件，如何保持性能的同时增加视觉效果，如何确保响应式设计兼容性。",
      },
      {
        step: 2,
        type: "planning",
        title: "方案规划",
        content:
          "基于分析结果，制定了以下计划：技术选型：React + TypeScript确保类型安全，Tailwind CSS实现现代化样式，Lucide React提供高质量图标，Framer Motion添加流畅动画。架构设计：可复用的组件设计模式，响应式布局系统，深色模式支持，无障碍访问优化。",
      },
      {
        step: 3,
        type: "design",
        title: "设计实现",
        content:
          "具体设计要素：视觉设计：渐变背景营造现代感，步骤指示器提供清晰导航，图标系统增强可识别性，卡片式布局提升层次感。交互设计：可折叠内容区域，悬停效果和过渡动画，键盘导航支持，触摸设备优化。",
      },
      {
        step: 4,
        type: "validation",
        title: "测试验证",
        content:
          "测试验证结果：功能测试：✅所有交互功能正常工作，✅响应式布局在不同屏幕尺寸下表现良好，✅深色模式切换无缝过渡，✅键盘导航完全可用。性能测试：✅组件渲染性能优异，✅动画流畅无卡顿，✅内存使用合理无泄漏。用户体验：✅视觉反馈清晰直观，✅操作逻辑符合用户预期，✅信息架构清晰易懂。",
      },
    ],
    null,
    2
  ),
  "[CONTENT_END_THINKING]",
  "\n\n",
  "## 总结\n",
  "思维链演示完成！这个JSON数组格式的四步骤思考过程展示了结构化的AI思维过程，每个步骤都包含类型、标题和详细内容，便于前端组件解析和渲染。\n\n",
  "### Real-time Insights\n",
  "\n\n### Generated Report\n",
  "[CONTENT_START_MCP_TOOL]",
  JSON.stringify(
    {
      tool: "dashboard_generator",
      action: "create_executive_report",
      parameters: {
        quarter: "Q3-2024",
        include_forecasts: true,
        format: "presentation",
      },
      result: {
        status: "completed",
        slides_generated: 12,
        key_metrics: {
          revenue: 550000,
          growth: 12.2,
          customer_satisfaction: 94.5,
        },
        recommendations: [
          "Increase Q4 marketing budget by 15%",
          "Launch new electronics product line",
          "Implement customer retention program",
        ],
      },
    },
    null,
    2
  ),
  "[CONTENT_END_MCP_TOOL]",
  "\n\nDashboard analysis complete! 🚀",
];

/**
 * Simulate streaming delay
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * GET handler for SSE streaming
 */
export async function GET(request: NextRequest) {
  // Create a readable stream for SSE
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();

      /**
       * Send SSE message
       */
      const sendMessage = (eventType: string, data: string) => {
        const message = JSON.stringify({ eventType, data });
        const sseData = `data: ${message}\n\n`;
        controller.enqueue(encoder.encode(sseData));
      };

      try {
        // Send content_start event
        sendMessage("content_start", "");
        await delay(500);

        // Send content chunks with realistic delays
        for (const chunk of content) {
          sendMessage("content", chunk);
          // Vary delay based on chunk size for realism
          const delayMs = Math.min(Math.max(chunk.length * 20, 100), 800);
          await delay(delayMs);
        }

        // Send content_end event
        await delay(300);
        sendMessage("content_end", "");
      } catch (error) {
        console.error("SSE streaming error:", error);
        sendMessage("error", "An error occurred while streaming content");
      } finally {
        controller.close();
      }
    },
  });

  // Return SSE response
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

/**
 * OPTIONS handler for CORS
 */
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
