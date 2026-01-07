// src/pages/Help.jsx
import {
  Box,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";

export default function Help() {
  const faqs = [
    {
      q: "How do I create a new project?",
      a: "Navigate to the Projects page and click on 'Add Project'. Fill in the details and save.",
    },
    {
      q: "How can I upload documents?",
      a: "Go to the Documents page and click 'Add Document'. You can upload PDFs, Word, Excel, or design files.",
    },
    {
      q: "Where can I track my tasks?",
      a: "All assigned tasks are visible under the My Task page. You can filter by status and due date.",
    },
    {
      q: "How do I submit receipts?",
      a: "Visit the Receipts page and click 'Upload Receipt'. Fill in the expense details and attach the receipt.",
    },
    {
      q: "How can I change my notification preferences?",
      a: "Open the Settings page and toggle Email or SMS notifications under the Notifications section.",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Help & Support
      </Typography>

      {/* FAQ Section */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Frequently Asked Questions
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <List>
          {faqs.map((faq, index) => (
            <ListItem key={index} alignItems="flex-start">
              <ListItemText
                primary={
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {faq.q}
                  </Typography>
                }
                secondary={faq.a}
              />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Contact Support */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Need More Help?
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="body2" sx={{ mb: 2 }}>
          If you didn’t find your answer in the FAQs, you can reach out to our support team.
        </Typography>
        <Button
          variant="contained"
          onClick={() => alert("Contacting support...")}
        >
          Contact Support
        </Button>
      </Paper>
    </Box>
  );
}
