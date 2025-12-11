
function Q1({ onNameChange })
{

	return(
			<div className="bg-green-200 rounded">
				<p>Who tf is you</p>
				<div className="flex gap-6 justify-center">
					<button onClick={()=> {
						onNameChange("Cock")
					}}>Cock</button>
					<button onClick={()=> {
						onNameChange("Balls")
					}}>Balls</button>
				</div>
			</div>
		);
}

export default Q1;