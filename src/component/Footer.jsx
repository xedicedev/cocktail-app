import { Box, Typography } from "@mui/material"

function Footer() {
    return (
        <footer>
            <Box sx={{ p: 2, background: '#d32f2f' }}>
                <Typography sx={{ color: '#fff', textAlign: 'center' }}>
                    Copyright &copy; {new Date().getFullYear()}
                </Typography>
            </Box>
        </footer>
    )
}

export default Footer