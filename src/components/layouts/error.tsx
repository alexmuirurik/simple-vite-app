const Error = ({ error }: { error: string }) => {
	return (
		<div className="flex justify-center items-center">
			<div className="border-b-2 border-neutral-200">
                <h1>{error}</h1>
            </div>
		</div>
	)
}

export default Error