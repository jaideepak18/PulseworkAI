import Card from "./Card";
function Mobile(){
    return(
        <div className="bor">
            <h1>MOBILES</h1>
        <div className="wtcd">
            <Card name = "Barbie" image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIHDh5pJNENbf_BachZ7q-qa0DK3GWEvWES00d3J5REw&s=10"/>
            <Card name = "Telecell" image= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMU0eZ-FQrQwu_bq6v-CXmjxiCpzeWJHV82_SfDMCmSw&s=10"/>
            <Card name = "Telephone" image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRPhjy0iEbhuGT_sWZoCoZhDQF8SWcfghUq_JqUxLjQA&s=10"/>
        </div>
        </div>
    )
}
export default Mobile;