import { Button, Card, CardActionArea, CardContent, CardMedia, List, ListItem, Typography } from "@mui/material"
import { useNavigate, useParams } from "react-router"
import { detailsById } from "../provider/cocktailProvider"
import { useContext, useEffect, useState } from "react"
import { DrawerContext } from "./Main"

function Details() {
    const {id} = useParams()
    const {open, setOpen} = useContext(DrawerContext)
    const navigate = useNavigate()
    const [cockt, setCockt] = useState({})
    const {name, cat, alc, glass, img, video, desc, ingr, measure} = cockt


    useEffect( () => { detailsById(id).then( data => setCockt(data)) } , [id])

    return (
            <Card sx={{ width: '50vh' , height: '100%', overflowY: 'auto' }} >
                <CardMedia component="img" height="400" image={img} alt={name} />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div"> {name} </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}> {desc} </Typography>
                    <Typography gutterBottom component="div">Glass: {glass}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Instructions: {desc}</Typography>
                    <List>
                        {ingr?.map( (item, i) => (<ListItem key={i}>▸ {item} ({measure[i]}) </ListItem>) )}
                    </List>
                </CardContent>
                <CardActionArea onClick={() => {setOpen(false); navigate('./')} }>
                    <Button  variant="outline" color="error">Close</Button>
                </CardActionArea>
            </Card>
        )
}

export default Details