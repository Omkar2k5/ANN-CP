import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Alert,
  Divider,
  Paper,
} from '@mui/material';
import {
  Architecture as ArchitectureIcon,
} from '@mui/icons-material';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function Architecture() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/architecture/explanation');
      setContent(response.data.content);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch architecture explanation');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <ArchitectureIcon sx={{ fontSize: 40, color: 'primary.main' }} />
        <Box>
          <Typography variant="h4">
            Model Architecture Explained
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Complete guide to LSTM architecture, layers, and activation functions
          </Typography>
        </Box>
      </Box>

      <Card>
        <CardContent>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3,
              '& h1': { 
                fontSize: '2rem', 
                fontWeight: 'bold', 
                mb: 2, 
                mt: 3,
                color: 'primary.main',
                borderBottom: '2px solid',
                borderColor: 'primary.main',
                pb: 1
              },
              '& h2': { 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                mb: 2, 
                mt: 3,
                color: 'secondary.main'
              },
              '& h3': { 
                fontSize: '1.25rem', 
                fontWeight: 'bold', 
                mb: 1.5, 
                mt: 2,
                color: 'text.primary'
              },
              '& p': { 
                mb: 2, 
                lineHeight: 1.8,
                fontSize: '1rem'
              },
              '& ul': { 
                mb: 2, 
                pl: 3 
              },
              '& li': { 
                mb: 1,
                lineHeight: 1.6 
              },
              '& code': {
                backgroundColor: 'grey.100',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '0.9em',
                fontFamily: 'monospace',
                color: 'error.main'
              },
              '& pre': {
                backgroundColor: '#1e1e1e',
                padding: 2,
                borderRadius: 1,
                overflow: 'auto',
                mb: 2
              },
              '& table': {
                width: '100%',
                borderCollapse: 'collapse',
                mb: 2,
                mt: 2
              },
              '& th': {
                backgroundColor: 'primary.main',
                color: 'white',
                padding: '12px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid',
                borderColor: 'divider'
              },
              '& td': {
                padding: '12px',
                borderBottom: '1px solid',
                borderColor: 'divider'
              },
              '& tr:hover': {
                backgroundColor: 'action.hover'
              },
              '& blockquote': {
                borderLeft: '4px solid',
                borderColor: 'primary.main',
                pl: 2,
                ml: 0,
                my: 2,
                fontStyle: 'italic',
                color: 'text.secondary'
              },
              '& hr': {
                my: 3,
                borderColor: 'divider'
              },
              '& strong': {
                fontWeight: 'bold',
                color: 'text.primary'
              }
            }}
          >
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </Paper>
        </CardContent>
      </Card>
    </Box>
  );
}
