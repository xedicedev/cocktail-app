import { Pagination, PaginationItem } from "@mui/material"

function Alphabet({setLetter}) {
    const abc = " ABCDEFGHIJKLMNOPQRSTUVWXYZ"

    return (
        <Pagination count={26} boundaryCount={13}  hideNextButton={true} hidePrevButton={true} sx={{pt: '20px'}}
            onChange={(_, val) => setLetter(abc[val])}
            renderItem={(item) => (
                <PaginationItem
                    {...item}
                    page={item.page ? abc[item.page] : ''}
                />
            )}
        />
    )
}

export default Alphabet