import { Card, CardContent, CardMedia, Grid, Typography } from "@mui/material"

function RandomError() {
    return (
        <Card>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>     
                    <CardMedia image='./assets/img/404.jpg' title='error' sx={{ height: 340 }} />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">ERROR</Typography>
                        <Typography gutterBottom variant="h6" component="div">Content can't load...</Typography>
                    </CardContent>
                </Grid>
            </Grid>
        </Card>
    )
}

export default RandomError