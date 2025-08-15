export default function Score({scoreNo, highScore}){
    return <div>
        Click on Every Unique Image
        <br></br>
        Score - {scoreNo}
        <br></br>
        {highScore === 0 ? '' : `High Score - ${highScore}`}
    </div>
}