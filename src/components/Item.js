import './Item.css';

function item(props){
    let ItemName = props.name
    let date = props.data
   
    return (
        <>
        
            <p className='item'>
               {ItemName}
               {date}
            </p>
            
        </>
    )
}

export default item;