import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { finalStatementText, finalStatementSubtext } from '../../content/endings';
import { citations } from '../../content/citations';

type FinalStatementProps = {
  readonly onRestart: () => void;
};

const FinalStatement = ({ onRestart }: FinalStatementProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        gap: 5,
        maxWidth: 860,
        mx: 'auto',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h1"
        sx={{ fontWeight: 700, lineHeight: 1.25 }}
      >
        {finalStatementText}
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: 'text.secondary', lineHeight: 1.9, textAlign: 'left', fontSize: '1.15rem' }}
      >
        {finalStatementSubtext}
      </Typography>

      <Divider sx={{ width: '100%', my: 2 }} />

      <Box sx={{ textAlign: 'left', width: '100%' }}>
        <Typography
          variant="body2"
          sx={{ fontWeight: 700, mb: 2, color: 'text.secondary' }}
        >
          References
        </Typography>
        {citations.map((citation) => (
          <Typography
            key={citation.id}
            variant="body2"
            sx={{
              mb: 1.5,
              color: 'text.secondary',
              fontSize: '0.875rem',
              lineHeight: 1.7,
              pl: 3,
              textIndent: '-1.5rem',
              ml: 2,
            }}
          >
            {citation.reference}
          </Typography>
        ))}
      </Box>

      <Divider sx={{ width: '100%', my: 2 }} />

      <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic', fontSize: '0.875rem', lineHeight: 1.7 }}>
        This is an academic artefact created for GST201 (Game Studies) at Torrens University Australia,
        responding to Cote, A. C., &amp; Harris, B. C. (2021). It is not affiliated with any game studio.
        All team members are fictional. Developer quotes are anonymised and sourced from published academic and journalistic work.
      </Typography>

      <Button
        variant="outlined"
        color="primary"
        size="large"
        onClick={onRestart}
        sx={{ mt: 2 }}
      >
        Restart
      </Button>
    </Box>
  );
};

export default FinalStatement;
