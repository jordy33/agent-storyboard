// UI translations. English is the default language; the Chinese source string is
// the message id (gettext style), so data values and prompt templates are never
// used as keys and stay untouched.
export const DEFAULT_LANGUAGE = "en";

const en = {
  // ── Shell ──
  "Agent 分镜台": "Agent Storyboard",
  "返回项目首页": "Back to projects",
  "切换到深色主题": "Switch to dark theme",
  "切换到浅色主题": "Switch to light theme",
  "新建项目": "New project",
  "项目模块": "Project sections",
  "脚本": "Script",
  "分镜": "Storyboard",
  "素材": "Assets",
  "重试保存": "Retry save",
  "已保存": "Saved",
  "待保存": "Unsaved",
  "保存中…": "Saving…",
  "保存失败，点击重试": "Save failed — click to retry",
  "总时长": "Total duration",
  "查看生成任务": "View generation tasks",
  "演示分镜": "Present storyboard",
  "演示：逐镜头全屏播放": "Present: full-screen shot-by-shot playback",
  "演示": "Present",
  "封面工作台": "Cover workspace",
  "封面": "Cover",
  "把所有待生成的镜头加入队列": "Queue every shot waiting to be generated",
  "批量生成": "Generate all",
  "新增镜头": "Add shot",
  "项目": "Project",
  "项目操作": "Project actions",
  "打开素材目录": "Open media folder",
  "视觉规范": "Visual guide",
  "查看 DESIGN.md": "View DESIGN.md",
  "导入 DESIGN.md": "Import DESIGN.md",
  "移除视觉规范": "Remove visual guide",
  "导出脚本": "Export script",
  "导出 Markdown": "Export Markdown",
  "导出 HTML": "Export HTML",
  "导出 Word": "Export Word",
  "复制纯文本": "Copy plain text",
  "主导航": "Main navigation",
  "风格库": "Style library",
  "环境与设置": "Environment & settings",
  "打开环境与设置": "Open environment & settings",
  "设置": "Settings",
  "视频分镜项目": "Video storyboard projects",
  "脚本、素材和生成任务都保存在本机。":
    "Scripts, assets, and generation tasks are stored on this machine.",
  "搜索项目": "Search projects",
  "为项目选择视觉风格，选中后会自动写入项目的 DESIGN.md 设计规范。":
    "Choose a visual style for a project; it is written into the project's DESIGN.md guide.",
  "风格分类": "Style categories",
  "全部": "All",
  "关闭": "Close",
  "视觉规范预览": "Visual guide preview",
  "选择此风格并应用到项目": "Choose this style and apply it to a project",
  "应用风格": "Apply style",
  "选择目标项目": "Choose target project",
  "将风格 {name} 的视觉规范写入哪个项目？":
    "Which project should receive the visual guide from <strong>{name}</strong>?",
  "将风格": "Which project should receive the visual guide from",
  "的视觉规范写入哪个项目？": "?",
  "取消": "Cancel",
  "确认应用": "Apply",

  // ── Script / voiceover ──
  "脚本草稿": "Script draft",
  "把完整口播、文章、访谈提纲或剪辑思路粘贴到这里。":
    "Paste a full voiceover, article, interview outline, or editing plan here.",
  "0 字": "0 chars",
  "{count} 字": "{count} chars",
  "把各镜头的台词按顺序汇总成完整脚本":
    "Combine each shot's dialogue into a full script, in order",
  "汇总镜头台词": "Combine shot dialogue",
  "已汇总 {count} 段台词到脚本": "Collected {count} dialogue segments into the script",
  "复制生成分镜指令": "Copy storyboard instructions",
  "口播配音": "Voiceover",
  "生成、试听并对齐脚本台词": "Generate, preview, and align script dialogue",
  "当前配音": "Current voiceover",
  "尚未生成配音": "No voiceover yet",
  "生成新版本": "Generate new version",
  "使用镜头台词生成新的口播": "Generate a new voiceover from shot dialogue",
  "可选地描述声音，或上传一段参考音频。":
    "Optionally describe the voice, or upload a reference audio clip.",
  "生成配音": "Generate voiceover",
  "声音描述": "Voice description",
  "可选": "Optional",
  "自然、清晰的普通话": "Natural, clear speech",
  "参考音频": "Reference audio",
  "上传 WAV / MP3 / M4A": "Upload WAV / MP3 / M4A",
  "删除": "Delete",
  "未上传参考音频": "No reference audio uploaded",
  "试听参考音频": "Preview reference audio",
  "支持 WAV、MP3、M4A。建议 10 到 20 秒、单人、安静环境的清晰人声。长文案会自动按句子分段生成，每段都以这份参考音频为准，音色不会越往后越偏。参考音频原文留空时会用本地 Whisper 自动识别。":
    "Supports WAV, MP3, and M4A. Use 10–20 seconds of clear, single-speaker audio recorded in a quiet room. Long scripts are generated sentence by sentence from this reference, keeping the voice consistent throughout. If the reference transcript is left blank, local Whisper transcribes it automatically.",
  "参考音频原文": "Reference transcript",
  "填写参考音频里说的原文": "Enter the words spoken in the reference audio",
  "台词对齐": "Dialogue alignment",
  "生成配音后，可识别台词并调整镜头时长。":
    "Once a voiceover is generated, recognize the dialogue and adjust shot durations.",
  "重新识别": "Recognize again",
  "应用镜头时长": "Apply shot durations",
  "识别并对齐": "Recognize and align",
  "已就绪": "Ready",
  "对齐中": "Aligning",
  "需要处理": "Needs attention",
  "生成中": "Generating",
  "生成中 {count}": "Generating {count}",
  "生成中 {done}/{total}": "Generating {done}/{total}",
  "排队 {count}": "Queued {count}",
  "失败 {count}": "Failed {count}",
  "时长未知": "Unknown duration",
  "{n} 秒": "{n} sec",
  "版本 {n} · {duration}": "Version {n} · {duration}",
  "已上传：{name}": "Uploaded: {name}",
  "当前项目没有带台词的镜头，无法进行对齐；请先在分镜中填写台词。":
    "This project has no shots with dialogue, so alignment is unavailable. Add dialogue on the Storyboard tab first.",
  "Whisper 已完成本地识别，可试听后微调时间。无台词镜头保留原时长。":
    "Whisper finished local recognition. Preview and fine-tune timings; shots without dialogue keep their original duration.",
  "尚未完成识别，请先点击“重新识别”。":
    'Recognition is not finished. Click "Recognize again" first.',
  "Whisper 已完成本地识别": "Whisper finished local recognition",
  "参考音频仅支持 WAV、MP3 或 M4A": "Reference audio must be WAV, MP3, or M4A",
  "上传参考音频…": "Uploading reference audio…",
  "参考音频已上传": "Reference audio uploaded",
  "删除参考音频…": "Deleting reference audio…",
  "参考音频已删除": "Reference audio deleted",
  "将镜头台词（无台词时使用脚本）以及已上传的参考音频（如有）发送到 VoxCPM 在线服务生成配音，继续？":
    "Generate a voiceover with the online VoxCPM service using the shot dialogue (or the script when there is none) and any uploaded reference audio. Continue?",
  "将覆盖有台词镜头的时长，无台词镜头保持不变。继续？":
    "This will overwrite the durations of shots with dialogue; shots without dialogue stay unchanged. Continue?",
  "更换版本": "Change version",
  "版本 {n} · {time}": "Version {n} · {time}",
  "版本 {n} · {time} · 当前使用": "Version {n} · {time} · In use",
  "展开“生成新版本”，开始制作口播。":
    'Open "Generate new version" to create a voiceover.',
  "生成并识别配音后，在这里试听和调整台词。":
    "After generating and recognizing a voiceover, preview and adjust the dialogue here.",
  "播放配音": "Play voiceover",
  "暂停配音": "Pause voiceover",
  "台词对齐播放位置": "Dialogue alignment playback position",
  "配音播放位置": "Voiceover playback position",
  "正在读取音频波形…": "Reading audio waveform…",
  "试听第 {n} 段：{text}": "Preview segment {n}: {text}",
  "第 {n} 段起点（秒）": "Segment {n} start (sec)",
  "第 {n} 段终点（秒）": "Segment {n} end (sec)",
  "调整第 {n} 段时间": "Adjust segment {n} timing",
  "识别后，台词片段会显示在这里。":
    "After recognition, dialogue segments appear here.",
  "音频无法播放，请检查配音文件是否可用。":
    "Audio cannot play. Check that the voiceover file is available.",
  "配音文件无法加载，请检查本地音频文件。":
    "The voiceover file could not be loaded. Check the local audio file.",
  "波形读取失败，仍可播放或定位":
    "Waveform failed to load; playback and seeking still work.",

  // ── Storyboard table ──
  "节奏检查": "Pacing check",
  "节奏检查 · {count} 条建议": "Pacing check · {count} suggestions",
  "节奏检查 · 无明显异常": "Pacing check · No obvious issues",
  "搜索台词 / 画面 / 备注": "Search dialogue / visuals / notes",
  "搜索镜头": "Search shots",
  "行高": "Row height",
  "详细：显示完整文案和大预览": "Detailed: show full text and large previews",
  "详细": "Detailed",
  "紧凑：一屏看更多镜头": "Compact: fit more shots on screen",
  "紧凑": "Compact",
  "镜头": "Shot",
  "媒体": "Media",
  "时长": "Duration",
  "台词文案": "Dialogue",
  "画面描述 / 生成提示词": "Visual description / generation prompt",
  "生成方式": "Generation method",
  "素材预览": "Asset preview",
  "备注": "Notes",
  "素材总览": "Asset overview",
  "素材筛选": "Asset filters",
  "图片": "Image",
  "视频": "Video",
  "秒": "sec",
  "输入这一镜的台词": "Enter this shot's dialogue",
  "描述画面，也作为生成提示词":
    "Describe the visual; also used as the generation prompt",
  "补充说明": "Additional notes",
  "生成素材": "Generate asset",
  "镜头操作": "Shot actions",
  "拖动调整镜头顺序": "Drag to reorder shots",
  "拖动调整顺序（Alt+↑/↓；在文本框里用 Ctrl+Alt+↑/↓）":
    "Drag to reorder (Alt+↑/↓; inside text fields use Ctrl+Alt+↑/↓)",
  "暂无素材": "No assets yet",
  "重命名": "Rename",
  "复制": "Duplicate",
  "镜头类型": "Shot type",
  "媒体类型": "Media type",
  "手动素材": "Manual asset",
  "自己上传图片或视频": "Upload your own image or video",
  "AI 生图": "AI image",
  "Image Generation：按画面描述生成图片":
    "Image Generation: generate an image from the visual description",
  "HyperFrames 动效": "HyperFrames motion",
  "用 HTML 生成动画 / 字幕 / 信息图视频":
    "Generate animation, subtitle, and infographic videos with HTML",
  "Remotion 动效": "Remotion motion",
  "用 React 生成程序化动画视频":
    "Generate programmatic animation videos with React",
  "干净知识封面": "Clean explainer cover",
  "黑蒙版白字": "Black overlay, white text",
  "真人抠头爆款": "Viral cutout head",
  "自定义 / 导入": "Custom / import",
  "本地素材": "Local asset",
  "等待上传": "Waiting for upload",
  "等待处理": "Queued",
  "已完成": "Complete",
  "生成失败": "Generation failed",
  "取消队列": "Cancel queue",
  "释放任务": "Release task",
  "填写封面提示词": "Enter a cover prompt",
  "重新生成封面": "Regenerate cover",
  "加入 Image Generation 队列": "Add to Image Generation queue",
  "重新上传": "Upload again",
  "填写画面描述": "Enter a visual description",
  "重新生成": "Regenerate",
  "批量生成，{count} 个镜头待生成": "Generate all, {count} shots pending",
  "点击定位到第一个失败的镜头": "Click to jump to the first failed shot",
  "点击定位到正在处理的镜头": "Click to jump to the shot being processed",
  "无": "None",
  "当前项目暂无镜头。": "This project has no shots yet.",
  "这个项目还没有镜头": "This project has no shots yet",
  "点右上角「＋ 新增镜头」手动添加，或在脚本页写好脚本后让 Agent 拆成分镜。":
    'Click "+ Add shot" in the top right, or write a script on the Script tab and have the agent break it into shots.',
  "没有匹配的镜头": "No matching shots",
  "已复制镜头 {n}（不含素材）": "Shot {n} duplicated (without assets)",
  "已删除镜头 {n}，其素材文件不再保留":
    "Shot {n} deleted; its asset file was removed",
  "已删除镜头 {n}": "Shot {n} deleted",
  "撤销（仅文案）": "Undo (text only)",
  "撤销": "Undo",
  "上移": "Move up",
  "下移": "Move down",
  "复制镜头": "Duplicate shot",
  "在下方插入镜头": "Insert shot below",
  "删除镜头": "Delete shot",
  "释放此任务？外部生成进程可能仍在运行，但旧结果将不再回填。":
    "Release this task? The external generation process may still be running, but old results will no longer be applied.",

  // ── Preview / presenter ──
  "A-ROLL 占位": "A-ROLL placeholder",
  "素材文件缺失": "Asset file missing",
  "镜头 {n} A-ROLL 口播占位": "Shot {n} A-ROLL talking-head placeholder",
  "点击上传图片/视频": "Click to upload image/video",
  "等待视频素材": "Waiting for video asset",
  "等待图片素材": "Waiting for image asset",
  "镜头 {n} 素材": "Shot {n} asset",
  "{title} · A-ROLL 占位": "{title} · A-ROLL placeholder",
  "{title} · Agent 分镜台": "{title} · Agent Storyboard",
  "{title} 副本": "{title} copy",
  "{name} 预览": "{name} preview",
  "{name} 风格预览": "{name} style preview",
  "镜头里还没有台词可以汇总": "No shot dialogue to collect yet",
  "脚本草稿里已有内容，用镜头台词覆盖它吗？":
    "The script draft already has content. Replace it with the shot dialogue?",
  "删除素材": "Delete asset",
  "等待素材": "Waiting for asset",
  "封面素材": "Cover asset",
  "第 {n} 镜": "Shot {n}",
  "这一镜还没有内容描述。": "This shot has no description yet.",
  "当前项目还没有镜头": "This project has no shots yet",
  "镜头 {n}": "Shot {n}",
  "镜头 {n} · {type}": "Shot {n} · {type}",
  "暂无描述": "No description",

  // ── Assets / uploads ──
  "当前筛选下暂无素材。": "No assets match this filter.",
  "还没有素材。在「分镜」页上传或生成后，会出现在这里。":
    "No assets yet. Upload or generate them on the Storyboard tab and they will appear here.",
  "上传中…": "Uploading…",
  "素材已上传": "Asset uploaded",
  "上传失败": "Upload failed",
  "删除素材…": "Deleting asset…",
  "素材已删除": "Asset deleted",
  "删除失败": "Delete failed",
  "封面参考图": "Cover reference image",
  "未上传参考图": "No reference image uploaded",
  "等待横屏封面": "Waiting for horizontal cover",
  "等待竖屏封面": "Waiting for vertical cover",
  "生成或上传后保存为 {file}，可在项目素材目录直接取用。":
    "Saved as {file} after generation or upload; available directly in the project's media folder.",
  "上传封面…": "Uploading cover…",
  "封面已上传": "Cover uploaded",
  "上传参考图…": "Uploading reference image…",
  "参考图已上传": "Reference image uploaded",
  "删除参考图…": "Deleting reference image…",
  "参考图已删除": "Reference image deleted",
  "删除封面…": "Deleting cover…",
  "封面已删除": "Cover deleted",
  "释放此封面任务？旧结果将不再回填。":
    "Release this cover task? Old results will no longer be applied.",
  "提交封面生成任务…": "Submitting cover generation task…",
  "已提交封面生成任务": "Cover generation task submitted",
  "封面任务已在队列中": "Cover task already queued",
  "提交失败": "Submission failed",
  "取消封面生成任务…": "Cancelling cover generation task…",
  "已取消封面生成任务": "Cover generation task cancelled",
  "取消失败": "Cancellation failed",
  "取消生成任务…": "Cancelling generation task…",
  "已取消生成任务": "Generation task cancelled",
  "任务已开始生成": "Generation already started",
  "任务已被 Agent 领取，无法取消":
    "The agent has claimed this task; it cannot be cancelled",
  "提交生成任务…": "Submitting generation task…",
  "已提交 {count} 个生成任务": "{count} generation tasks submitted",
  "任务已在队列或生成中": "Task already queued or generating",
  "已打开素材目录：{path}": "Opened media folder: {path}",
  "生成中 {count} 个镜头": "Generating {count} shots",
  "排队中 {count} 个镜头": "Queued {count} shots",
  "导出失败": "Export failed",

  // ── Project dialogs / cards ──
  "项目设置": "Project settings",
  "项目名称": "Project name",
  "画面比例": "Aspect ratio",
  "视觉规范（可选）": "Visual guide (optional)",
  "未选择 DESIGN.md": "No DESIGN.md selected",
  "已选择 DESIGN.md": "DESIGN.md selected",
  "选择文件": "Choose file",
  "创建项目": "Create project",
  "重命名项目": "Rename project",
  "保存名称": "Save name",
  "项目视觉规范": "Project visual guide",
  "移除 DESIGN.md？": "Remove DESIGN.md?",
  "后续生成任务将不再应用这份视觉规范，已有素材不会被修改。":
    "Future generation tasks will no longer use this visual guide. Existing assets are not changed.",
  "确认移除": "Remove",
  "永久删除": "Delete permanently",
  "删除这个项目？": "Delete this project?",
  "已复制项目（不含素材和配音）":
    "Project duplicated (without assets and voiceover)",
  "1 个项目": "1 project",
  "{count} 个项目": "{count} projects",
  "1 个镜头 · {duration} · {ratio}": "1 shot · {duration} · {ratio}",
  "{visible} / {total} 个项目": "{visible} / {total} projects",
  "{count} 个镜头 · {duration} · {ratio}":
    "{count} shots · {duration} · {ratio}",
  "“{title}”包含 {count} 个镜头。删除后项目和全部素材将无法恢复。":
    '"{title}" contains {count} shots. Deleting it removes the project and all its assets permanently.',
  "没有找到包含“{query}”的项目": 'No projects found containing "{query}"',
  "选择名称与画面比例": "Choose a name and aspect ratio",
  "项目不存在或已被删除": "Project not found or already deleted",
  "项目已永久删除": "Project permanently deleted",
  "项目已创建，但视觉规范导入失败：{error}":
    "Project created, but the visual guide could not be imported: {error}",
  "替换 DESIGN.md": "Replace DESIGN.md",
  "已配置视觉规范": "Visual guide configured",
  "未配置视觉规范": "No visual guide",
  "替换视觉规范…": "Replacing visual guide…",
  "导入视觉规范…": "Importing visual guide…",
  "视觉规范已更新": "Visual guide updated",
  "视觉规范已导入": "Visual guide imported",
  "导入失败": "Import failed",
  "视觉规范已移除": "Visual guide removed",
  "获取项目列表失败，请检查服务是否正常":
    "Could not load projects. Check that the server is running.",
  "还没有项目，请先创建一个项目": "No projects yet. Create one first.",
  "应用风格失败：{error}": "Failed to apply style: {error}",
  "尚无未保存的修改": "No unsaved changes",
  "尚有未保存的修改，请重试保存后继续":
    "There are unsaved changes. Try saving again before continuing.",
  "当前项目已在其他窗口中删除":
    "This project was deleted in another window",
  "请求失败": "Request failed",

  // ── Pacing messages ──
  "镜头 {start}–{end} 连续使用 {type}，可检查画面变化是否足够":
    "Shots {start}–{end} use {type} consecutively; check whether the visuals change enough",
  "镜头 {n} {detail}": "Shot {n} {detail}",
  "时长无效": "has an invalid duration",
  "不足 1 秒，可能难以看清": "is under 1 second and may be hard to read",
  "超过 15 秒，可检查停留是否过长": "is over 15 seconds; check whether it stays too long",
  "台词较密，建议试听确认语速": "has dense dialogue; preview it to confirm pacing",

  // ── Environment dialog ──
  "环境检查": "Environment check",
  "配音、Agent 和生图通道是否可用。":
    "Check whether voiceover, the agent, and image generation are available.",
  "准备检查": "Ready to check",
  "检查配音服务、FFmpeg 和本机 Agent":
    "Check the voiceover service, FFmpeg, and the local agent",
  "完成": "Done",
  "检查中…": "Checking…",
  "正在检查配音服务、FFmpeg 和本机 Agent":
    "Checking the voiceover service, FFmpeg, and the local agent",
  "正常": "Ready",
  "未检测到": "Not detected",
  "1 项需要处理": "1 item needs attention",
  "{count} 项需要处理": "{count} items need attention",
  "分镜台运行正常": "Storyboard is running normally",
  "配音和素材处理所需的组件都已就绪":
    "Everything needed for voiceover and asset processing is ready.",
  "配音": "Voiceover",
  "配音服务": "Voiceover service",
  "VoxCPM 在线服务已连接": "Connected to the online VoxCPM service",
  "无法连接 VoxCPM 在线服务，请检查网络":
    "Cannot reach the online VoxCPM service. Check your network.",
  "未检测到 FFmpeg 或 FFprobe：配音转码和时长读取需要它。macOS：brew install ffmpeg":
    "FFmpeg or FFprobe not detected; voiceover transcoding and duration reading need it. macOS: brew install ffmpeg",
  "台词对齐（Whisper）": "Dialogue alignment (Whisper)",
  "未检测到 whisper-cli：用于把配音对齐到镜头台词，没有它仍可生成配音。macOS：brew install whisper-cpp":
    "whisper-cli not detected; it aligns the voiceover to shot dialogue, and voiceover still works without it. macOS: brew install whisper-cpp",
  "缺少识别模型：": "Recognition model missing: ",
  "Agent 与生图": "Agents & image generation",
  "未检测到 Codex CLI": "Codex CLI not detected",
  "未检测到 Claude Code": "Claude Code not detected",
  "AI 生图": "AI image generation",
  "可通过 Codex 的 image_gen 出图":
    "Images can be generated through Codex image_gen",
  "Codex 尚未登录，登录后即可出图":
    "Codex is not signed in; sign in to generate images",
  "需要安装并登录 Codex CLI；否则请让 Agent 自带的生图能力出图，或手动上传素材":
    "Install and sign in to Codex CLI; otherwise use your agent's built-in image generation or upload assets manually",
  "检查失败": "Check failed",

  // ── Cover workspace ──
  "短视频封面工作台": "Short-video cover workspace",
  "短视频封面": "Short-video cover",
  "关闭封面工作台": "Close cover workspace",
  "封面比例": "Cover aspect ratio",
  "竖屏 9:16": "Vertical 9:16",
  "横屏 16:9": "Horizontal 16:9",
  "等待封面素材": "Waiting for cover asset",
  "未生成": "Not generated",
  "本地上传": "Upload local file",
  "删除封面": "Delete cover",
  "封面模板": "Cover template",
  "封面标题（可选）": "Cover title (optional)",
  "例如：忙碌不等于产出": "e.g. Busy is not the same as productive",
  "参考图（可选）": "Reference image (optional)",
  "上传参考图": "Upload reference image",
  "删除参考图": "Delete reference image",
  "封面提示词": "Cover prompt",
  "描述封面视觉": "Describe the cover visual",

  // ── Presenter / lightbox ──
  "关闭预览": "Close preview",
  "分镜演示": "Storyboard presentation",
  "关闭演示": "Close presentation",
  "上一个镜头": "Previous shot",
  "下一个镜头": "Next shot",
  "内容描述": "Description",
  "横屏封面": "Horizontal cover",
  "竖屏封面": "Vertical cover",

  // ── HTML blocks built in JS ──
  "projects.welcome":
    "<strong>No projects yet — start here</strong><ol><li>Click “New project” on the right and choose a name and aspect ratio.</li><li>Paste the script on the “Script” tab, or tell your agent (Codex / Claude Code): <code>Create a 9:16 short-video storyboard project</code>.</li><li>Review the shots on the “Storyboard” tab, then click “Generate all” to have the agent create images and clips. Results fill in automatically.</li></ol>",
  "projects.newCard":
    "<span>＋</span><strong>New project</strong><small>Choose a name and aspect ratio</small>",

  // ── Export documents ──
  "项目：{title}": "Project: {title}",
  "画面比例：{ratio}": "Aspect ratio: {ratio}",
  "镜头数量：{count}": "Shots: {count}",
  "总时长：{duration}": "Total duration: {duration}",
  "视觉规范：{state}": "Visual guide: {state}",
  "已配置 DESIGN.md": "DESIGN.md configured",
  "未配置": "Not configured",
  "导出时间：{time}": "Exported: {time}",
  "分镜脚本": "Storyboard script",
  "媒体：{value}": "Media: {value}",
  "时长：{value} 秒": "Duration: {value} sec",
  "生成方式：{value}": "Generation method: {value}",
  "状态：{value}": "Status: {value}",
  "镜头脚本": "Shot script",
  "类型": "Type",
  "口播/字幕": "Voiceover / subtitles",
  "录屏/画面": "Screen recording / visuals",
  "形式：{ratio}，约 {duration}，共 {count} 个镜头，素材预览不在本文档展示。":
    "Format: {ratio}, about {duration}, {count} shots. Asset previews are not shown in this document.",
  "视觉规范：{state}。": "Visual guide: {state}.",
  "导出时间：{time}。": "Exported: {time}.",
  "Markdown 已导出": "Markdown exported",
  "HTML 已导出": "HTML exported",
  "Word 已导出": "Word exported",
  "脚本文本已复制": "Script text copied",
  "生成分镜指令已复制": "Storyboard instructions copied",

  // ── Style library data ──
  "极简白": "Minimal White",
  "现代极简": "Modern Minimal",
  "编辑杂志": "Editorial Magazine",
  "文字叙事": "Text & Narrative",
  "苹果风格": "Apple Style",
  "科技产品": "Tech Products",
  "粗野主义": "Brutalism",
  "大胆表现": "Bold Expression",
  "霓虹科技": "Neon Tech",
  "科幻赛博": "Sci-Fi & Cyberpunk",
  "奢华质感": "Luxury Texture",
  "高端品牌": "Premium Brands",
  "赛博界面": "Cyber HUD",
  "暖调叙事": "Warm Narrative",
  "扁平色彩": "Flat Color",
  "现代简约": "Modern Minimal",
  "未来科幻": "Futuristic Sci-Fi",
  "毛玻璃": "Glassmorphism",
  "极致简洁，大面积留白，让内容成为焦点。适合知识科普、产品介绍类视频。":
    "Ultra-clean with generous white space, putting the content in focus. Great for explainers and product introductions.",
  "印刷品质感，优雅排版，适合深度内容、访谈记录、纪录片风格的视频。":
    "Print-quality texture and elegant typography for in-depth pieces, interviews, and documentary-style videos.",
  "苹果式克制美学，大图少文，精致细节。适合科技产品展示、品牌宣传片。":
    "Apple-style restrained aesthetics: large visuals, little text, refined detail. Great for tech products and brand films.",
  "原始粗犷的设计语言，大胆配色，冲击力强。适合创意短片、潮流内容。":
    "Raw, rugged design language with bold colors and strong impact. Great for creative shorts and trend content.",
  "赛博朋克霓虹美学，暗底发光，科技感十足。适合游戏、加密、AI 主题视频。":
    "Cyberpunk neon aesthetics — glow on dark backgrounds and a strong tech feel. Great for gaming, crypto, and AI videos.",
  "金色黑金质感，高端大气。适合品牌宣传、高端产品、奢侈品内容。":
    "Gold and black luxury with a premium feel. Great for brand films, high-end products, and luxury content.",
  "科幻 HUD 界面风，数据可视化，未来感十足。适合科技解读、数据分析视频。":
    "Sci-fi HUD interface style with data visualization and a futuristic feel. Great for tech explainers and data analysis.",
  "温暖舒适的色调，适合生活方式、旅行、美食、人文故事类视频。":
    "Warm, comfortable tones for lifestyle, travel, food, and human-interest stories.",
  "扁平化设计，干净色块，现代感强。适合教程讲解、产品功能介绍。":
    "Flat design with clean color blocks and a modern feel. Great for tutorials and product walkthroughs.",
  "现代简约设计，流畅线条，精致排版。适合 SaaS 产品、商业内容。":
    "Modern minimal design with flowing lines and refined typography. Great for SaaS products and business content.",
  "深邃的科技感，全息蓝光、金属质感。适合 AI、航天、前沿科技主题。":
    "Deep tech aesthetics with holographic blue light and metallic texture. Great for AI, aerospace, and frontier tech.",
  "流行的毛玻璃效果，透明层次，现代感强。适合 App 展示、UI 演示视频。":
    "Popular glassmorphism with translucent layers and a modern feel. Great for app showcases and UI demos."
};

export const messages = { en };

export function t(key, vars) {
  const template = en[key];
  const text = template === undefined ? key : template;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
  );
}

const ATTRIBUTES = ["placeholder", "title", "aria-label", "aria-valuetext", "alt"];
const SKIP_CHILDREN = new Set(["SCRIPT", "STYLE", "TEXTAREA", "PRE", "CODE"]);

function translateTextNode(node) {
  const value = node.nodeValue;
  const trimmed = value.trim();
  if (!trimmed || !Object.prototype.hasOwnProperty.call(en, trimmed)) return;
  node.nodeValue = value.replace(trimmed, en[trimmed]);
}

function translateAttributes(element) {
  for (const attribute of ATTRIBUTES) {
    const value = element.getAttribute(attribute);
    if (value === null) continue;
    const trimmed = value.trim();
    if (!trimmed || !Object.prototype.hasOwnProperty.call(en, trimmed)) continue;
    element.setAttribute(attribute, value.replace(trimmed, en[trimmed]));
  }
}

function walk(root) {
  if (!root) return;
  // Text node.
  if (root.nodeType === 3) {
    translateTextNode(root);
    return;
  }
  if (root.nodeType === 9 || root.nodeType === 11) {
    for (const child of root.childNodes) walk(child);
    return;
  }
  if (root.nodeType !== 1) return;
  translateAttributes(root);
  if (root.tagName === "TEMPLATE") {
    walk(root.content);
    return;
  }
  if (SKIP_CHILDREN.has(root.tagName)) return;
  for (const child of root.childNodes) walk(child);
}

export function applyStaticI18n(root = document) {
  walk(root);
  if (typeof document !== "undefined") {
    document.documentElement.lang = "en";
    document.title = t("Agent 分镜台");
  }
}
