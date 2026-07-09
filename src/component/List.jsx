import { Box, Grid, Typography } from "@mui/material"
import Cocktail from "./Cocktail"
import { listByFirstLetter } from "../provider/cocktailProvider"
import { useEffect, useState } from "react"
import Alphabet from "./Alphabet"

function List() {
    const [data, setData] = useState([])
    const [error, setError] = useState(false)
    const [letter, setLetter] = useState('a')

    useEffect( () => { listByFirstLetter(letter).then(data => {
        if (data) {
            setData(data)
            setError(false)
        } else setError(true)        
    }) } , [letter])

    return (
        <>
            <Alphabet setLetter={setLetter} />
            <Box sx={{py: 5}}>
                {error ? <Typography variant="h5">There are not some cocktail started by {letter}</Typography> :
                <Grid container spacing={{ xs: 2, md: 3 }} >
                    {data.map((cockt, i) => (
                        <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Cocktail cockt={cockt} />
                        </Grid>
                    ))}
                </Grid>
                }
            </Box>
        </>
    )
}

export default List