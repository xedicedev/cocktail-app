import { createContext, useState } from "react";
import Details from "./Details"
import List from "./List"
import Random from "./Random"
import RandomError from "./RandomError"
import { Drawer } from "@mui/material";
import { useNavigate } from "react-router";

export const DrawerContext = createContext()

function Main() {
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    return (
        <DrawerContext value={{open, setOpen}}>
            <Random /> 
            <List />
            <Drawer open={open} onClose={() => {setOpen(!open); navigate(`./`) }} aria-hidden={!open}>
                <Details />
            </Drawer>
        </DrawerContext>
    )
}

export default Main