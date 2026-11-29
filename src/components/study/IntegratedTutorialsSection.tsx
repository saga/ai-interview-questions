import { isValidElement, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOutlined, CopyOutlined, LeftOutlined, ReadOutlined } from '@ant-design/icons';
import { App as AntdApp, Button, Divider, List, Modal, Space, Tag, Typography } from 'antd';
import { Mermaid } from '@ant-design/x';
import { XMarkdown, type ComponentProps as MarkdownComponentProps } from '@ant-design/x-markdown';
import '@ant-design/x-markdown/themes/light.css';
import type { KnowledgeNode } from '../../schemas/knowledge';
import type { LearningTrackId } from '../../data/learningTracks';
import { SNOWFLAKE_INTEGRATED_TUTORIALS } from '../../data/learning/snowflake';
import { SAP_INTEGRATED_TUTORIALS } from '../../data/learning/sap';

function mermaidSource(node: ReactNode): string {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(mermaidSource).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return mermaidSource(node.props.children);
  return '';
}

function MarkdownMermaid({ children, className, style }: MarkdownComponentProps) {
  return <Mermaid className={className} style={style}>{mermaidSource(children)}</Mermaid>;
}

export const MARKDOWN_COMPONENTS = { mermaid: MarkdownMermaid };

interface Props {
  trackId: LearningTrackId;
  nodes: KnowledgeNode[];
  onSelectNode: (nodeId: string) => void;
}

function levelLabel(level: string): string {
  return level === 'foundation' ? '基础' : level === 'intermediate' ? '中级' : '进阶';
}

export function IntegratedTutorialsSection({ trackId, nodes, onSelectNode }: Props) {
  const { message } = AntdApp.useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTutorialId = searchParams.get('tutorial');
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>();
  const tutorials = trackId === 'sap-it-service-consultant'
    ? SAP_INTEGRATED_TUTORIALS
    : trackId === 'snowflake' ? SNOWFLAKE_INTEGRATED_TUTORIALS : [];
  const activeTutorial = tutorials.find((item) => item.id === activeId);
  const nodeById = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);

  useEffect(() => {
    if (!requestedTutorialId) {
      setActiveId(undefined);
      return;
    }
    if (tutorials.some((item) => item.id === requestedTutorialId)) {
      setActiveId(requestedTutorialId);
      setOpen(true);
    }
  }, [requestedTutorialId, tutorials]);

  const updateTutorialUrl = (tutorialId?: string, replace = false) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (tutorialId) next.set('tutorial', tutorialId);
      else next.delete('tutorial');
      return next;
    }, { replace });
  };

  const openTutorial = (tutorialId: string) => {
    setActiveId(tutorialId);
    setOpen(true);
    updateTutorialUrl(tutorialId);
  };

  const close = () => {
    setOpen(false);
    setActiveId(undefined);
    updateTutorialUrl(undefined, true);
  };

  const copyTutorialLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      message.success('教程链接已复制');
    } catch {
      message.error('复制失败，请直接复制浏览器地址栏中的链接');
    }
  };

  if (tutorials.length === 0) return null;

  return (
    <>
      <Button
        size="middle"
        icon={<BookOutlined />}
        onClick={() => { setActiveId(undefined); setOpen(true); }}
      >
        端到端教程 · {tutorials.length} 篇
      </Button>

      <Modal
        open={open}
        title={activeTutorial?.title ?? '端到端教程'}
        onCancel={close}
        footer={null}
        width={1040}
        styles={{ body: { maxHeight: '78vh', overflowY: 'auto' } }}
        destroyOnHidden
      >
        {activeTutorial ? (
          <>
            <Button
              type="link"
              icon={<LeftOutlined />}
              onClick={() => { setActiveId(undefined); updateTutorialUrl(undefined); }}
              style={{ paddingInline: 0, marginBottom: 12 }}
            >
              返回教程目录
            </Button>
            <Space wrap style={{ marginBottom: 12 }}>
              <Tag color="blue">{levelLabel(activeTutorial.level)}</Tag>
              <Tag>{activeTutorial.estimatedMinutes} 分钟</Tag>
              <Tag>{activeTutorial.linkedKnowledgeNodeIds.length} 个关联知识点</Tag>
              <Button size="small" icon={<CopyOutlined />} onClick={() => void copyTutorialLink()}>
                复制教程链接
              </Button>
            </Space>
            <Typography.Paragraph className="study-tutorial-intro">
              {activeTutorial.description}
            </Typography.Paragraph>
            <div className="study-article">
              <XMarkdown
                content={activeTutorial.content.replace(/^#\s+[^\r\n]+(?:\r?\n)+/, '')}
                components={MARKDOWN_COMPONENTS}
                className="x-markdown-light"
              />
            </div>
            <Divider />
            <Typography.Title level={5}>继续学习关联知识点</Typography.Title>
            <Space wrap>
              {activeTutorial.linkedKnowledgeNodeIds.map((nodeId) => {
                const node = nodeById.get(nodeId);
                return node ? (
                  <Button
                    key={nodeId}
                    type="link"
                    size="small"
                    onClick={() => { onSelectNode(nodeId); setOpen(false); setActiveId(undefined); }}
                  >
                    {node.name}
                  </Button>
                ) : null;
              })}
            </Space>
            {activeTutorial.references.length > 0 && (
              <>
                <Divider />
                <Typography.Title level={5}>参考资料</Typography.Title>
                <List
                  size="small"
                  dataSource={activeTutorial.references}
                  renderItem={(reference) => (
                    <List.Item>
                      <Typography.Link href={reference.url} target="_blank" rel="noreferrer">
                        {reference.title}
                      </Typography.Link>
                      <Typography.Text type="secondary">{reference.publisher}</Typography.Text>
                    </List.Item>
                  )}
                />
              </>
            )}
          </>
        ) : (
          <>
            <Typography.Paragraph type="secondary">
              从完整工程场景出发，按设计、实施、验证和运行维护串起相关知识点。
            </Typography.Paragraph>
            <List
              itemLayout="vertical"
              dataSource={tutorials}
              renderItem={(tutorial) => (
                <List.Item
                  actions={[
                    <Button
                      key="read"
                      type="link"
                      icon={<ReadOutlined />}
                      onClick={() => openTutorial(tutorial.id)}
                    >
                      阅读教程
                    </Button>,
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Space wrap size={8}>
                        <Typography.Text strong>{tutorial.title}</Typography.Text>
                        <Tag>{levelLabel(tutorial.level)}</Tag>
                      </Space>
                    }
                    description={
                      <>
                        <Typography.Paragraph style={{ marginBottom: 4 }}>
                          {tutorial.description}
                        </Typography.Paragraph>
                        <Typography.Text type="secondary">
                          {tutorial.estimatedMinutes} 分钟 · {tutorial.linkedKnowledgeNodeIds.length} 个关联知识点
                        </Typography.Text>
                      </>
                    }
                  />
                </List.Item>
              )}
            />
          </>
        )}
      </Modal>
    </>
  );
}
