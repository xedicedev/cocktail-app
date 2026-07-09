import { Box, Button, Card, CardActions, CardContent, CardMedia, Grid, List, ListItem, ListItemText, Typography } from "@mui/material"
import { randomCocktail } from "../provider/cocktailProvider"
import { useEffect, useState } from "react"
import RandomSkeleton from "./RandomSkeleton"
import RandomError from "./RandomError"

function Random() {
    const [cockt, setCockt] = useState({})
    const [call, setCall] = useState(0)
    const [load, setLoad]= useState(true)
    const [error, setError]= useState(false)
    const {id, name, cat, alc, glass, img, video, desc, ingr, measure} = cockt

    useEffect( () => {  randomCocktail().then(
        data =>{ 
            setCockt(data) 
            setLoad(false)
            setError(false)
        },
        reject => {
            setLoad(false)
            setError(true)
        }
    ) }, [call] )

    return (
        load ? <RandomSkeleton /> :
        error ? <RandomError /> :
        <Card>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>         
                    <CardMedia
                        sx={{ height: 340 }}
                        image={img}
                        title={name}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">{name}</Typography>
                        <Typography gutterBottom variant="h6" component="div">{cat} ({alc})</Typography>
                        <Typography gutterBottom component="div">Glass: {glass}</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>Instructions: {desc}</Typography>
                        <List>
                            {ingr?.map( (item, i) => (<ListItem key={i}>▸ {item} ({measure[i]}) </ListItem>) )}
                        </List>
                    </CardContent>
                    <CardActions sx={{display: 'flex', justifyContent: 'end'}}>
                        <Button onClick={() => {
                            setCall(call + 1)
                            setLoad(true)
                        }} size="small" variant="outlined" color="error">Yenilə</Button>
                    </CardActions>
                </Grid>
            </Grid>
        </Card>
    )
}

export default Random