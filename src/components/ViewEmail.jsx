
import { useOutletContext, useLocation } from 'react-router-dom';
import { emptyProfilePic } from '../constants/constant';
import { ArrowBack, Delete, Archive, Report, MoreVert, Print, OpenInNew, StarBorder, Reply, Forward } from '@mui/icons-material';
import { useState } from 'react';
import { Box, Typography, styled, IconButton, Dialog, DialogContent, DialogTitle } from '@mui/material';
import { Close } from '@mui/icons-material';
const Wrapper = styled(Box)(({ opendrawer }) => ({
    marginLeft: opendrawer ? 250 : 0,
    width: '100%',
    backgroundColor: '#f6f8fc',
    minHeight: '100vh'
}));

const Header = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderBottom: '1px solid #e0e0e0',
    backgroundColor: '#fff',
    gap: 8
});

const Subject = styled(Typography)({
    fontSize: 22,
    fontWeight: 400,
    padding: '20px 16px 10px 16px',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#fff'
});

const Indicator = styled(Box)({
    fontSize: 12,
    backgroundColor: '#e8eaed',
    color: '#5f6368',
    borderRadius: 4,
    marginLeft: 8,
    padding: '2px 8px',
    fontWeight: 500
});

const EmailContent = styled(Box)({
    backgroundColor: '#fff',
    margin: '0',
    padding: '0 16px'
});

const EmailHeader = styled(Box)({
    display: 'flex',
    alignItems: 'flex-start',
    padding: '20px 0',
    borderBottom: '1px solid #e0e0e0'
});

const Image = styled('img')({
    borderRadius: '50%',
    width: 40,
    height: 40,
    marginRight: 16,
    backgroundColor: '#e8eaed'
});

const SenderInfo = styled(Box)({
    flex: 1,
    '& > div': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
});

const SenderName = styled(Typography)({
    fontSize: 14,
    fontWeight: 500,
    color: '#202124',
    marginBottom: 4
});

const SenderEmail = styled(Typography)({
    fontSize: 12,
    color: '#5f6368',
    '& span': {
        color: '#5f6368'
    }
});

const DateText = styled(Typography)({
    fontSize: 12,
    color: '#5f6368',
    whiteSpace: 'nowrap'
});

const EmailBody = styled(Box)({
    padding: '20px 0',
    fontSize: 14,
    lineHeight: 1.6,
    color: '#202124',
    fontFamily: 'Roboto, Arial, sans-serif',
    whiteSpace: 'pre-wrap', // This preserves line breaks and spaces
    wordWrap: 'break-word',
    overflowWrap: 'break-word'
});

const AttachmentSection = styled(Box)({
    padding: '16px 0',
    borderTop: '1px solid #e0e0e0'
});



const ActionButtons = styled(Box)({
    padding: '16px 0',
    display: 'flex',
    gap: 8
});

const ActionButton = styled(Box)({
    padding: '8px 24px',
    border: '1px solid #dadce0',
    borderRadius: 4,
    fontSize: 14,
    color: '#5f6368',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fff',
    '&:hover': {
        backgroundColor: '#f8f9fa'
    }
});
 

const AttachmentBox = styled(Box)({
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: 12,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f8f9fa',
    cursor: 'pointer',
    textDecoration: 'none',
    '&:hover': {
        backgroundColor: '#f1f3f4'
    }
});

const PDFDialog = styled(Dialog)({
    '& .MuiDialog-paper': {
        maxWidth: '90vw',
        width: '90vw',
        maxHeight: '90vh',
        height: '90vh',
        margin: 20
    }
});

const ViewEmail = () => {
    const { openDrawer } = useOutletContext();
    const { state } = useLocation();
    const { email } = state;
     const [openPDF, setOpenPDF] = useState(false);
    const pdfFileName = '18XXXXX841_01-12-2022_01-12-2023_unlocked.pdf'
    
    const handleOpenPDF = () => {
        setOpenPDF(true);
    };

    const handleClosePDF = () => {
        setOpenPDF(false);
    };


    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return date.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit', 
                hour12: true 
            });
        }
        
        if (date.toDateString() === yesterday.toDateString()) {
            return `${date.toLocaleString('default', { month: 'short' })} ${date.getDate()}`;
        }

        return `${date.toLocaleString('default', { month: 'short' })} ${date.getDate()}, ${date.getFullYear()}`;
    };




    return (
        <Wrapper opendrawer={openDrawer ? 1 : 0}>
            <Header>
                <IconButton size="small" onClick={() => window.history.back()}>
                    <ArrowBack fontSize="small" />
                </IconButton>
                <IconButton size="small">
                    <Archive fontSize="small" />
                </IconButton>
                <IconButton size="small">
                    <Report fontSize="small" />
                </IconButton>
                <IconButton size="small">
                    <Delete fontSize="small" />
                </IconButton>
                <Box sx={{ flexGrow: 1 }} />
                <IconButton size="small">
                    <Print fontSize="small" />
                </IconButton>
                <IconButton size="small">
                    <OpenInNew fontSize="small" />
                </IconButton>
            </Header>

            <Subject>
                {email.subject} 
                <Indicator>Inbox</Indicator>
            </Subject>

            <EmailContent>
                <EmailHeader>
                    <Image src={emptyProfilePic} alt="profile" />
                    <SenderInfo>
                        <Box>
                            <Box>
                                <SenderName>
                                    {email.from || email.to.split('@')[0]}
                                </SenderName>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <IconButton size="small">
                                        <StarBorder fontSize="small" />
                                    </IconButton>
                                    <DateText>{formatDate(email.date)}</DateText>
                                    <IconButton size="small">
                                        <MoreVert fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Box>
                        <SenderEmail>
                            to me <span>▼</span>
                        </SenderEmail>
                    </SenderInfo>
                </EmailHeader>

                <EmailBody>
                    {email.body}
                </EmailBody>

  <AttachmentSection>
                    <Typography 
                        variant="caption" 
                        color="textSecondary" 
                        sx={{ display: 'block', mb: 1 }}
                    >
                        1 Attachment • Scanned by Gmail
                    </Typography>

                    <AttachmentBox onClick={handleOpenPDF}>
                        <Box 
                            sx={{ 
                                width: 40, 
                                height: 40, 
                                backgroundColor: '#fff',
                                border: '1px solid #dadce0',
                                borderRadius: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 20
                            }}
                        >
                            📄
                        </Box>

                        <Box>
                            <Typography variant="body2" fontWeight={500}>
                                {pdfFileName}
                            </Typography>

                            <Typography variant="caption" color="textSecondary">
                                PDF • Click to view
                            </Typography>
                        </Box>
                    </AttachmentBox>
                </AttachmentSection>

                <ActionButtons>
                    <ActionButton>
                        <Reply fontSize="small" />
                        Reply
                    </ActionButton>
                    <ActionButton>
                        <Forward fontSize="small" />
                        Forward
                    </ActionButton>
                </ActionButtons>
            </EmailContent>

            {/* PDF Viewer Modal */}
            <PDFDialog 
                open={openPDF} 
                onClose={handleClosePDF}
            >
                <DialogTitle 
                    sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        borderBottom: '1px solid #e0e0e0',
                        padding: '12px 16px'
                    }}
                >
                    <Typography variant="h6" fontSize={16}>
                        {pdfFileName}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        {/* <IconButton onClick={handleDownloadPDF} size="small" title="Download">
                            <Download fontSize="small" />
                        </IconButton> */}
                        <IconButton onClick={handleClosePDF} size="small">
                            <Close />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ padding: 0, height: '100%' }}>
                    <iframe
                        src={`/${pdfFileName}#toolbar=1`}
                        width="100%"
                        height="100%"
                        title="PDF Viewer"
                        style={{ border: 'none' }}
                    />
                </DialogContent>
            </PDFDialog>
        </Wrapper>
    );
}

export default ViewEmail;