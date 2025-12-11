

function Nav(props)
{
	return(
      <div className="bg-blue-500 flex flex-row-reverse gap-6">
        <p>{props.name}</p>
        <p>About Us</p>
        <p>About Yourelf</p>
      </div>
    );
}

export default Nav;