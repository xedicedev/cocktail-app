import { Box, Card, CardActions, CardContent,  Grid, List, ListItem, ListItemText, Skeleton } from "@mui/material"

function RandomSkeleton() {
    return (
        <Card>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>     
                    <Skeleton variant="rectangular" width="100%" height={340} />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <CardContent>
                        <Skeleton width="60%" height={36}/>
                        <Skeleton width="70%" height={30}/>
                        <Skeleton width="50%" height={24} />
                        <Skeleton width="30%" height={24} />
                        <Skeleton width="100%" height={24} />
                        <Skeleton width="100%" height={24} />
                        <Skeleton width="60%" height={24} />
                        <List>
                            <Skeleton width="40%" height={18} />
                            <Skeleton width="40%" height={18} />
                            <Skeleton width="40%" height={18} />
                        </List>
                    </CardContent>
                    <CardActions sx={{display: 'flex', justifyContent: 'end'}}>
                        <Skeleton width="20%" height={24} />
                    </CardActions>
                </Grid>
            </Grid>
        </Card>
    )
}

export default RandomSkeleton