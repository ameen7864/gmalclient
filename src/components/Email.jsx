import { ListItem, Checkbox, Typography, Box, styled } from "@mui/material";
import { StarBorder, Star, AttachFile } from '@mui/icons-material';
import useApi from '../hooks/useApi';
import { API_URLS } from "../services/api.urls";
import { useNavigate } from "react-router-dom";
import { routes } from "../routes/routes";

const Wrapper = styled(ListItem)(({ isread }) => ({
    padding: '0 10px',
    background: '#ffffff',
    borderBottom: '1px solid #e0e0e0',
    cursor: 'pointer',
    height: 48,
    overflow: 'hidden',
    '&:hover': {
        boxShadow: 'inset 1px 0 0 #dadce0, inset -1px 0 0 #dadce0, 0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)',
        zIndex: 1
    }
}));

const Date = styled(Typography)({
    marginLeft: 'auto',
    fontSize: 12,
    color: '#5f6368',
    minWidth: 70,
    textAlign: 'right',
    paddingLeft: 12,
    flexShrink: 0
});

const SenderName = styled(Typography)(({ isread }) => ({
    width: 200,
    fontSize: 14,
    fontWeight: isread ? 400 : 700,
    color: '#202124',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    paddingRight: 16,
    flexShrink: 0
}));

const SubjectText = styled('span')(({ isread }) => ({
    fontWeight: isread ? 400 : 700,
    color: '#202124'
}));

const BodyPreview = styled('span')({
    fontWeight: 400,
    color: '#5f6368'
});

const ContentBox = styled(Box)({
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    fontSize: 14,
    lineHeight: '20px',
    minWidth: 0
});

const Email = ({ email, setStarredEmail, selectedEmails, setSelectedEmails }) => {
    const toggleStarredEmailService = useApi(API_URLS.toggleStarredMails);
    const navigate = useNavigate();

    const toggleStarredEmail = () => {
        toggleStarredEmailService.call({ id: email._id, value: !email.starred });
        setStarredEmail(prevState => !prevState);
    };

    const handleChange = () => {
        if (selectedEmails.includes(email._id)) {
            setSelectedEmails(prevState => prevState.filter(id => id !== email._id));
        } else {
            setSelectedEmails(prevState => [...prevState, email._id]);
        }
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
                hour12: false 
            });
        }
        
        if (date.getFullYear() === today.getFullYear()) {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        }

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    // Function to strip HTML tags and get plain text
    const getPlainText = (html) => {
        if (!html) return '';
        const temp = document.createElement('div');
        temp.innerHTML = html;
        return temp.textContent || temp.innerText || '';
    };

    // Truncate text to specific length
   const truncateText = (text, maxLength = 100) => {
    if (!text) return '';

    const cleanText = text.replace(/\s+/g, ' ').trim();

    if (cleanText.length <= maxLength) {
        return cleanText; // no dots if short
    }

    return cleanText.substring(0, maxLength) + '...';
};

    const bodyPreview = truncateText(getPlainText(email?.body), 100);

    return (
        <Wrapper isread={email?.read ? 1 : 0}>
            <Checkbox 
                size="small" 
                checked={selectedEmails.includes(email?._id)}
                onChange={handleChange}
                sx={{ 
                    padding: '0 8px 0 0',
                    flexShrink: 0,
                    '& .MuiSvgIcon-root': { fontSize: 20 }
                }}
            />

            {email?.starred ? 
                <Star 
                    fontSize="small" 
                    style={{ marginRight: 8, color: "#f4b400", cursor: 'pointer', flexShrink: 0 }} 
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleStarredEmail();
                    }} 
                />
            : 
                <StarBorder 
                    fontSize="small" 
                    style={{ marginRight: 8, cursor: 'pointer', flexShrink: 0 }} 
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleStarredEmail();
                    }} 
                />
            }

            <Box 
                onClick={() => navigate(routes.view.path, { state: { email }})}
                sx={{ 
                    display: "flex", 
                    alignItems: "center", 
                    flex: 1,
                    overflow: "hidden",
                    minWidth: 0
                }}
            >
                {/* Sender Name */}
                <SenderName isread={email?.read ? 1 : 0}>
                    {email?.name || email?.to?.split('@')[0] || 'Unknown'}
                </SenderName>

                {/* Subject + Body Preview */}
                <ContentBox>
                    <Typography
                        sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            flex: 1,
                            minWidth: 0,
                            fontSize: 14
                        }}
                    >
                        <SubjectText isread={email?.read ? 1 : 0}>
                            {email?.subject || '(no subject)'}
                        </SubjectText>
                        {bodyPreview && (
                            <BodyPreview>
                                {' — '}{bodyPreview}
                            </BodyPreview>
                        )}
                    </Typography>
                </ContentBox>

                {/* Attachment Icon */}
                {email?.attachment && (
                    <AttachFile 
                        fontSize="small" 
                        sx={{ 
                            color: '#5f6368', 
                            marginLeft: 1,
                            fontSize: 16,
                            flexShrink: 0
                        }} 
                    />
                )}

                {/* Date */}
                {/* <Date>
                    {formatDate(email?.date)}
                </Date> */}
            </Box>
        </Wrapper>
    );
};

export default Email;