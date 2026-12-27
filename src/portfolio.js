import siemens from './media/Siemens_AG_logo.svg'
import schneider from './media/SchneiderElectric_Logo.svg'

import album from './album.json'

const photosByPath = import.meta.glob('./media/*.jpg', {eager:true, import:'default'})
export const photos = album.map(([id,caption,alt])=>({
  src:photosByPath['./media/'+id+'.jpg'], alt, caption
}))

export const experience = [
  {
    org:'施耐德电气', logo:schneider, date:'2026.12 至今', role:'软件开发实习生',
    title:'团队知识平台', note:'wiki-through-mcp',
    summary:'把团队的 Wiki 接到 Codex 和 Copilot。修完 bug，助手就能把解法写成草稿，交给同事审核。',
    details:[
      ['从排查记录到 Wiki','一次排查往往留下很长的对话。真正值得留下来的，是问题发生在什么条件下、试过什么、最后怎么修好。我用 Skills 把这些信息整理成简短的 Wiki 条目，也让助手能主动提交经验。'],
      ['助手沿用工程师的权限','我通过 MCP 开放 Wiki 的查询、新增和更新能力。工程师不必离开开发环境，助手也只能在当前用户的权限范围内操作。下次遇到类似问题，工程师能直接查阅之前的处理办法。'],
      ['检索方式','目前没用 RAG。每条经验在写入前已经过整理，助手直接查询 Wiki。遇到适用条件写得不完整的条目，工程师可以在编辑器里补充，再提交审核。']
    ]
  },
  {
    org:'西门子中国', logo:siemens, date:'2025.11 – 2026.03', role:'AI 应用开发实习生',
    title:'开源许可证 AI 清查助手',
    summary:'用 LangGraph 做了开源许可证清查助手。一份报告原来要做几个小时，现在约 10 分钟。',
    details:[
      ['多许可证判断','同一组件可能附带多份许可证，使用声明有时还不完整。我把声明内容和文件路径放在一起比对，先缩小候选范围，再让模型解释选择依据。'],
      ['人工复核','先按文件路径筛出非功能性许可证，再处理多许可证选择，最后由大模型补查规则没覆盖的情况。关键步骤等待工程师确认后才写回结果。'],
      ['用历史报告回测','我用历史项目的原始文件回放完整流程，分别检查判断和最终报告。与历史人工结论的端到端一致率为 98% 至 99%。这项指标衡量历史样本的一致程度，正式交付仍需人工复核。']
    ]
  }
]

export const projects = [
  {
    org:'个人项目',date:'2026.05 – 2026.08',title:'Coding Agent Runtime',
    summary:'用 Python 写的编程助手。压缩长对话后，',
    result:'GAIA Pass@1 从 44.7% 提升到 53.3%。',
    details:[
      ['给长任务留出上下文','工具输出和报错会逐渐占满上下文。我先分三级压缩工具结果，再把会话整理成三层记忆，保留任务目标、已经做出的决定和下一步。模型可以主动压缩，达到阈值时也能自动触发。'],
      ['把一次纠正留到下次','助手从用户反馈中提取可复用的规则，新增或更新 Skill。我用规则检查和模型评审找出没遵守要求的回答，试跑修订后的版本，再比较效果。'],
      ['把工具调用放在权限检查之后','我在同一个执行循环里调度模型、本地工具、MCP 和子 Agent。需要先规划的任务可以等用户确认方案，再执行操作。不同项目的长期记忆分开保存。']
    ]
  },
  {
    org:'个人项目',date:'开发中',title:'CGFeed 视频信息流', note:'feed-cursor',
    summary:'用 Go 写视频流后端。最近在琢磨，刷到一半有人发了新视频，怎么翻页才不会刷到上一条？',
    details:[
      ['从一个能复现的问题出发','假设第一页返回 A 和 B，这时列表头部插入了 X。如果下一次仍跳过两条，就会读到 B 和 C。前后两页都出现了 B。'],
      ['目前做到哪一步','我已经写了注册、登录、JWT 鉴权相关代码，最近在练习用 Redis 按排名和分数查询。下一步准备拿同一时间发布的多条内容测试分页边界，验证游标设计。']
    ]
  }
]
