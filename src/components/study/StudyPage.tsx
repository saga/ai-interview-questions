import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Alert,
  App as AntdApp,
  Button,
  Card,
  Collapse,
  Divider,
  Drawer,
  Empty,
  Grid,
  Input,
  Layout,
  List,
  Progress,
  Select,
  Space,
  Tag,
  Tree,
  Typography,
} from 'antd';
import type { DataNode } from 'antd/es/tree';
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  CopyOutlined,
  MenuOutlined,
  ReadOutlined,
  RocketOutlined,
  SearchOutlined,
  RobotOutlined,
} from '@ant-design/icons';
import { XMarkdown } from '@ant-design/x-markdown';
import '@ant-design/x-markdown/themes/light.css';
import type { KnowledgeNode } from '../../schemas/knowledge';
import { knowledgePriorityLabel } from '../../domain/knowledge/priorityLabel';
import type { Question } from '../../schemas/question';
import {
  CAMPUS_EMPLOYMENT_COURSE_TOPICS,
  SAP_COURSERA_COURSE_TOPICS,
  SAP_IT_SERVICE_COURSE_TOPICS,
  SAP_JUNIOR_PRACTICE_TOPICS,
  SECURITY_ARCHITECTURE_COURSE_TOPICS,
  SNOWFLAKE_COURSE_TOPICS,
  getLearningTrack,
  type LearningTrackId,
} from '../../data/learningTracks';
import { TAXONOMY, topicLabel as taxonomyTopicLabel } from '../../data/taxonomy';
import { IntegratedTutorialsSection, MARKDOWN_COMPONENTS } from './IntegratedTutorialsSection';
import {
  SNOWFLAKE_LEARNING_CONTENT,
  SNOWFLAKE_LEARNING_OVERVIEW,
} from '../../data/learning/snowflake';
import {
  SAP_LEARNING_CONTENT,
  SAP_LEARNING_OVERVIEW,
} from '../../data/learning/sap';
import { AI_LEARNING_OVERVIEW, getAiLearningContent } from '../../data/learning/ai';
import {
  getStudyProgress,
  markArticleCompleted,
  markNodeReviewed,
  recordArticleOpened,
} from '../../storage/study';
import type { StoredStudyProgress } from '../../storage/db';
import { questionsForKnowledgeNode } from '../../domain/learningTracks';

interface Props {
  trackId: LearningTrackId;
  nodes: KnowledgeNode[];
  questions: Question[];
  onGoTrain: (nodeId: string) => void;
  onAskTutor: (node: KnowledgeNode, articleContent?: string) => void;
}

const TOPIC_LABELS = new Map<string, string>([
  ...TAXONOMY.flatMap((domain) => domain.topics),
  ...SNOWFLAKE_COURSE_TOPICS,
  ...SECURITY_ARCHITECTURE_COURSE_TOPICS,
  ...CAMPUS_EMPLOYMENT_COURSE_TOPICS,
  ...SAP_IT_SERVICE_COURSE_TOPICS,
  ...SAP_COURSERA_COURSE_TOPICS,
  ...SAP_JUNIOR_PRACTICE_TOPICS,
].map(({ id, label }) => [id, label]));

function labelForTopic(topicId: string): string {
  return TOPIC_LABELS.get(topicId) ?? taxonomyTopicLabel(topicId);
}

function referenceTypeLabel(type: string): string {
  switch (type) {
    case 'official': return '官方文档';
    case 'paper': return '论文';
    case 'standard': return '标准';
    case 'engineering': return '工程实践';
    case 'case': return '案例';
    case 'book': return '书籍';
    default: return type;
  }
}

export default function StudyPage({ trackId, nodes, questions, onGoTrain, onAskTutor }: Props) {
  const track = getLearningTrack(trackId);
  const { message } = AntdApp.useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedNodeId = searchParams.get('node') ?? nodes[0]?.id ?? '';
  const selectNode = (nodeId: string) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('node', nodeId);
      next.delete('tutorial');
      next.delete('article');
      return next;
    });
  };
  const copyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      message.success(selectedArticle ? '文章链接已复制' : '知识点链接已复制');
    } catch {
      message.error('复制失败，请直接复制浏览器地址栏中的链接');
    }
  };
  const [progress, setProgress] = useState<StoredStudyProgress[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [nodeSearch, setNodeSearch] = useState('');
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const screens = Grid.useBreakpoint();
  // 992px 以下改用抽屉：336px 固定目录 + 正文会把阅读区挤到 400px 以下。
  const isCompact = !screens.lg;

  const isSnowflake = trackId === 'snowflake';
  const isSap = trackId === 'sap-it-service-consultant';
  const isAi = trackId === 'ai';
  const courseOverview = isSnowflake
    ? SNOWFLAKE_LEARNING_OVERVIEW
    : isSap ? SAP_LEARNING_OVERVIEW : isAi ? AI_LEARNING_OVERVIEW : undefined;
  const courseContent = isSnowflake
    ? SNOWFLAKE_LEARNING_CONTENT
    : isSap ? SAP_LEARNING_CONTENT : isAi ? getAiLearningContent(nodes) : undefined;
  const contentByNode = useMemo(
    () => new Map((courseContent ?? []).map((pack) => [pack.nodeId, pack])),
    [courseContent],
  );
  const progressByNode = useMemo(
    () => new Map(progress.map((item) => [item.nodeId, item])),
    [progress],
  );

  const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? nodes[0];
  const selectedPack = selectedNode ? contentByNode.get(selectedNode.id) : undefined;
  const requestedArticleId = searchParams.get('article');
  const selectedArticle = selectedPack?.articles.find((article) => article.id === requestedArticleId)
    ?? selectedPack?.articles[0];
  const selectedProgress = selectedNode
    ? progressByNode.get(selectedNode.id)
    : undefined;
  const selectedArticleCompleted = Boolean(
    selectedArticle && selectedProgress?.completedArticleIds.includes(selectedArticle.id),
  );

  const completedNode = (nodeId: string): boolean => {
    const row = progressByNode.get(nodeId);
    if (row?.completedNode) return true;
    const pack = contentByNode.get(nodeId);
    return Boolean(
      pack?.articles.length &&
      pack.articles.every((article) => row?.completedArticleIds.includes(article.id)),
    );
  };

  const completedNodeCount = nodes.filter((node) => completedNode(node.id)).length;
  const completionPercent = nodes.length
    ? Math.round((completedNodeCount / nodes.length) * 100)
    : 0;
  const questionCount = selectedNode
    ? questionsForKnowledgeNode(questions, selectedNode.id).length
    : 0;

  useEffect(() => {
    let active = true;
    setLoadingProgress(true);
    setProgress([]);
    void getStudyProgress(trackId).then((rows) => {
      if (!active) return;
      setProgress(rows);
      setLoadingProgress(false);
    });
    return () => { active = false; };
  }, [trackId]);

  useEffect(() => {
    if (!nodes.length) return;

    const routeNodeId = searchParams.get('node');
    if (routeNodeId && nodes.some((node) => node.id === routeNodeId)) return;

    const fallbackNodeId = nodes[0].id;
    setSearchParams((current) => {
      if (current.get('node') === fallbackNodeId) return current;
      const next = new URLSearchParams(current);
      next.set('node', fallbackNodeId);
      return next;
    }, { replace: true });
  }, [nodes, searchParams, setSearchParams]);

  useEffect(() => {
    if (loadingProgress || !selectedNode || !selectedArticle) return;
    void recordArticleOpened(trackId, selectedNode.id, selectedArticle.id).then((updated) => {
      if (!updated) return;
      setProgress((current) => [
        ...current.filter((item) => item.nodeId !== updated.nodeId),
        updated,
      ]);
    });
  }, [trackId, selectedNode?.id, selectedArticle?.id, loadingProgress]);

  const filteredNodes = useMemo(() => {
    const keyword = nodeSearch.trim().toLocaleLowerCase();
    if (!keyword) return nodes;
    return nodes.filter((node) => {
      const searchableText = [
        node.id,
        node.name,
        labelForTopic(node.topic),
        node.summary,
        ...node.required,
        ...node.misconceptions,
      ].join(' ').toLocaleLowerCase();
      return searchableText.includes(keyword);
    });
  }, [nodes, nodeSearch]);

  const expandedTopicKeys = useMemo(
    () => [...new Set(filteredNodes.map((node) => `topic:${node.topic}`))],
    [filteredNodes],
  );

  const treeData = useMemo<DataNode[]>(() => {
    const grouped = new Map<string, KnowledgeNode[]>();
    for (const node of filteredNodes) {
      const group = grouped.get(node.topic) ?? [];
      group.push(node);
      grouped.set(node.topic, group);
    }
    return [...grouped.entries()]
      .sort(([a], [b]) =>
        labelForTopic(a).localeCompare(labelForTopic(b), 'zh-CN'),
      )
      .map(([topicId, topicNodes]) => ({
        key: `topic:${topicId}`,
        title: (
          <span className="study-topic-row">
            <Typography.Text strong ellipsis title={labelForTopic(topicId)}>
              {labelForTopic(topicId)}
            </Typography.Text>
            <Typography.Text type="secondary" className="study-topic-count">{topicNodes.length}</Typography.Text>
          </span>
        ),
        selectable: false,
        children: topicNodes
          .slice()
          .sort((a, b) =>
            a.priority === b.priority
              ? a.name.localeCompare(b.name, 'zh-CN')
              : a.priority === 'P0' ? -1
                : b.priority === 'P0' ? 1
                  : a.priority === 'P1' ? -1 : 1,
          )
          .map((node) => {
            const done = completedNode(node.id);
            return {
              key: `node:${node.id}`,
              title: (
                <span className="study-node-row">
                  <Typography.Text ellipsis title={node.name}>{node.name}</Typography.Text>
                  <Tag className="study-node-priority" color={node.priority === 'P0' ? 'red' : node.priority === 'P1' ? 'blue' : 'default'}>{knowledgePriorityLabel(node.priority, trackId)}</Tag>
                  {done && (
                    <CheckCircleFilled
                      className="study-node-done"
                      style={{ color: '#389e0d' }}
                      title="已完成学习资料"
                    />
                  )}
                </span>
              ),
            };
          }),
      }));
  }, [filteredNodes, progressByNode, trackId, contentByNode]);

  const handleComplete = async () => {
    if (!selectedNode) return;
    const updated = selectedArticle
      ? await markArticleCompleted(trackId, selectedNode.id, selectedArticle.id)
      : await markNodeReviewed(trackId, selectedNode.id);
    if (updated) {
      setProgress((current) => [
        ...current.filter((item) => item.nodeId !== updated.nodeId),
        updated,
      ]);
    }
  };

  const selectedNodeCompleted = selectedNode ? completedNode(selectedNode.id) : false;
  const courseObjectives = courseOverview?.objectives ?? [];
  const courseRoadmap = courseOverview?.roadmap ?? [];
  const articleBody = useMemo(
    () => selectedArticle?.content.replace(/^#\s+[^\r\n]+(?:\r?\n)+/, '') ?? '',
    [selectedArticle?.content],
  );

  const directoryContent = (
    <div className="study-directory">
      <Card
        size="small"
        title="课程目录"
        extra={<Typography.Text type="secondary">{nodes.length} 项</Typography.Text>}
        className="study-directory-card"
        styles={{
          body: {
            maxHeight: isCompact ? 'calc(100dvh - 190px)' : 'calc(100dvh - 220px)',
            overflowY: 'auto',
          },
        }}
      >
        <div className="study-directory-progress">
          <Typography.Text type="secondary" className="study-progress-label">
            已读完成 {completedNodeCount}/{nodes.length}
          </Typography.Text>
          <Progress percent={completionPercent} size="small" showInfo={false} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <Input
            allowClear
            size="middle"
            prefix={<SearchOutlined />}
            placeholder="搜索知识点、主题或关键词"
            value={nodeSearch}
            onChange={(event) => setNodeSearch(event.target.value)}
          />
          <Typography.Text type="secondary" style={{ display: 'block', marginTop: 6, fontSize: 12 }}>
            {nodeSearch.trim()
              ? `匹配 ${filteredNodes.length} / ${nodes.length} 个知识点`
              : `${nodes.length} 个知识点`}
          </Typography.Text>
        </div>
        {loadingProgress ? (
          <Typography.Text type="secondary">正在加载学习进度…</Typography.Text>
        ) : filteredNodes.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="没有匹配的知识点" />
        ) : (
          <Tree
            blockNode
            defaultExpandAll={false}
            defaultExpandedKeys={nodes[0] ? [`topic:${nodes[0].topic}`] : []}
            expandedKeys={nodeSearch.trim() ? expandedTopicKeys : undefined}
            autoExpandParent={Boolean(nodeSearch.trim())}
            selectedKeys={selectedNode ? [`node:${selectedNode.id}`] : []}
            treeData={treeData}
            onSelect={(keys) => {
              const key = String(keys[0] ?? '');
              if (key.startsWith('node:')) {
                selectNode(key.slice(5));
                setDirectoryOpen(false);
              }
            }}
          />
        )}
      </Card>

      <Collapse
        ghost
        size="small"
        className="study-course-outline"
        items={[{
          key: 'outline',
          label: '课程目标与学习路线',
          children: (
            <>
              {courseOverview ? (
                <>
                  <Typography.Paragraph type="secondary">
                    {courseOverview.introduction}
                  </Typography.Paragraph>
                  <List
                    size="small"
                    split={false}
                    dataSource={courseObjectives}
                    renderItem={(item) => <List.Item style={{ paddingBlock: 4 }}>{item}</List.Item>}
                  />
                  <Divider style={{ marginBlock: 8 }} />
                  <List
                    size="small"
                    split={false}
                    dataSource={courseRoadmap}
                    renderItem={(item, index) => (
                      <List.Item style={{ paddingBlock: 4 }}>
                        <Typography.Text type="secondary" style={{ marginRight: 8 }}>
                          {index + 1}.
                        </Typography.Text>
                        {item}
                      </List.Item>
                    )}
                  />
                </>
              ) : (
                <>
                  <Typography.Paragraph>{track.description}</Typography.Paragraph>
                  {'learningPathUrl' in track && (
                    <Typography.Link href={track.learningPathUrl} target="_blank" rel="noreferrer">
                      查看课程路线与资料
                    </Typography.Link>
                  )}
                </>
              )}
            </>
          ),
        }]}
      />
    </div>
  );

  return (
    <div className="study-page">
      {(isCompact || isSnowflake || isSap) && (
        <div className="study-toolbar">
          {isCompact && (
            <Button
              icon={<MenuOutlined />}
              onClick={() => setDirectoryOpen(true)}
            >
              课程目录
            </Button>
          )}
          {(isSnowflake || isSap) && (
            <Space align="center" size={12} wrap className="study-toolbar-tools">
              <IntegratedTutorialsSection trackId={trackId} nodes={nodes} onSelectNode={selectNode} />
            </Space>
          )}
        </div>
      )}

      <Layout className="study-layout">
        {!isCompact && (
          <Layout.Sider width={336} theme="light" className="study-directory-sider">
            {directoryContent}
          </Layout.Sider>
        )}
        {isCompact && (
          <Drawer
            title="课程目录"
            placement="left"
            width="min(90vw, 380px)"
            open={directoryOpen}
            onClose={() => setDirectoryOpen(false)}
            styles={{ body: { padding: 12 } }}
          >
            {directoryContent}
          </Drawer>
        )}

        <Layout.Content className="study-reader">
          {!selectedNode ? (
            <Card><Empty description="当前课程没有知识节点" /></Card>
          ) : (
            <Card
              className="study-reader-card"
              title={
                <div className="study-reader-heading">
                  <Typography.Title level={4} style={{ margin: 0 }}>
                    {selectedNode.name}
                  </Typography.Title>
                  <Space wrap size={6} style={{ marginTop: 6 }}>
                    <Tag>{labelForTopic(selectedNode.topic)}</Tag>
                    <Tag color={selectedNode.priority === 'P0' ? 'red' : selectedNode.priority === 'P1' ? 'blue' : 'default'}>{knowledgePriorityLabel(selectedNode.priority, trackId)}</Tag>
                    {selectedArticle && (
                      <>
                        <Tag color="success">完整教程</Tag>
                        <Typography.Text type="secondary" className="study-reading-time">
                          <ClockCircleOutlined /> {selectedArticle.estimatedMinutes} 分钟
                        </Typography.Text>
                      </>
                    )}
                    {!selectedPack && <Tag>知识摘要</Tag>}
                    {selectedNodeCompleted && <Tag color="success">已完成资料学习</Tag>}
                  </Space>
                </div>
              }
              extra={
                <Space wrap className="study-reader-actions">
                  <Button
                    icon={<CopyOutlined />}
                    onClick={() => void copyArticleLink()}
                    title={selectedArticle ? '复制这篇知识文章的独立链接' : '复制这个知识点页面的链接'}
                  >
                    {selectedArticle ? '复制文章链接' : '复制知识点链接'}
                  </Button>
                  <Button
                    icon={<RobotOutlined />}
                    onClick={() => onAskTutor(selectedNode, selectedArticle?.content)}
                  >
                    向 Copilot 学习
                  </Button>
                  <Button
                    type="primary"
                    icon={<RocketOutlined />}
                    disabled={questionCount === 0}
                    onClick={() => onGoTrain(selectedNode.id)}
                  >
                    知识点检测{questionCount ? ` · ${questionCount} 题` : ''}
                  </Button>
                </Space>
              }
            >
              {selectedPack && selectedArticle ? (
                <>
                  {selectedPack.articles.length > 1 && (
                    <div style={{ marginBottom: 16 }}>
                      <Typography.Text strong style={{ display: 'block', marginBottom: 6 }}>本知识点的学习资料</Typography.Text>
                      <Select
                        showSearch
                        optionFilterProp="label"
                        style={{ width: '100%', maxWidth: 560 }}
                        value={selectedArticle.id}
                        options={selectedPack.articles.map((article) => ({
                          value: article.id,
                          label: `${article.title} · ${article.kind === 'core' ? '主教程' : article.kind === 'deep-dive' ? '深度专题' : '案例'} · ${article.estimatedMinutes} 分钟`,
                        }))}
                        onChange={(articleId) => {
                          setSearchParams((current) => {
                            const next = new URLSearchParams(current);
                            next.set('article', articleId);
                            return next;
                          });
                        }}
                      />
                    </div>
                  )}
                  <div className="study-article">
                    <XMarkdown
                      content={articleBody}
                      components={MARKDOWN_COMPONENTS}
                      className="x-markdown-light"
                    />
                  </div>
                  <Divider />
                  <Space className="study-completion-row" style={{ width: '100%', justifyContent: 'space-between' }} wrap>
                    <Typography.Text type="secondary">
                      {selectedArticleCompleted
                        ? '已标记阅读完成；这不代表已经掌握。'
                        : '读完后标记进度；掌握程度以独立检测结果为准。'}
                    </Typography.Text>
                    <Button
                      type={selectedArticleCompleted ? 'default' : 'primary'}
                      icon={selectedArticleCompleted ? <CheckCircleFilled /> : <ReadOutlined />}
                      disabled={selectedArticleCompleted || loadingProgress}
                      onClick={() => void handleComplete()}
                    >
                      {selectedArticleCompleted ? '已完成阅读' : '标记为已读'}
                    </Button>
                  </Space>
                  <Divider />
                  <Typography.Title level={5}>参考资料</Typography.Title>
                  <List
                    size="small"
                    dataSource={selectedPack.references}
                    renderItem={(reference) => (
                      <List.Item>
                        <Space direction="vertical" size={2} style={{ width: '100%' }}>
                          <Space wrap>
                            <Tag>{referenceTypeLabel(reference.type)}</Tag>
                            <Typography.Link href={reference.url} target="_blank" rel="noreferrer">
                              {reference.title}
                            </Typography.Link>
                          </Space>
                          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                            {reference.publisher} · {reference.verifiedAt === '待核验'
                              ? '来源待复核'
                              : `核对日期 ${reference.verifiedAt}`}
                          </Typography.Text>
                          <Typography.Text type="secondary">
                            {reference.relevance}
                          </Typography.Text>
                        </Space>
                      </List.Item>
                    )}
                  />
                </>
              ) : (
                <>
                  <Typography.Paragraph className="study-node-summary">
                    {selectedNode.summary}
                  </Typography.Paragraph>
                  <Alert
                    type="info"
                    showIcon
                    message="当前节点提供的是学习摘要"
                    description="摘要用于建立知识地图和复习重点，不等同于完整教材。可以继续向 Copilot 追问，也可以使用知识点检测检查理解。"
                    style={{ marginBottom: 16 }}
                  />
                  <Typography.Title level={5}>需要掌握</Typography.Title>
                  <List
                    size="small"
                    dataSource={selectedNode.required}
                    renderItem={(item) => <List.Item>{item}</List.Item>}
                  />
                  {selectedNode.misconceptions.length > 0 && (
                    <>
                      <Typography.Title level={5}>常见误区</Typography.Title>
                      <List
                        size="small"
                        dataSource={selectedNode.misconceptions}
                        renderItem={(item) => <List.Item>{item}</List.Item>}
                      />
                    </>
                  )}
                  <Divider />
                  <Space className="study-completion-row" style={{ width: '100%', justifyContent: 'space-between' }} wrap>
                    <Typography.Text type="secondary">
                      {selectedNodeCompleted
                        ? '已完成学习摘要复习；不代表知识掌握。'
                        : '查看摘要后可以标记已复习。'}
                    </Typography.Text>
                    <Button
                      type={selectedNodeCompleted ? 'default' : 'primary'}
                      icon={selectedNodeCompleted ? <CheckCircleFilled /> : <ReadOutlined />}
                      disabled={selectedNodeCompleted || loadingProgress}
                      onClick={() => void handleComplete()}
                    >
                      {selectedNodeCompleted ? '已完成复习' : '标记为已复习'}
                    </Button>
                  </Space>
                </>
              )}
            </Card>
          )}
        </Layout.Content>
      </Layout>
    </div>
  );
}
