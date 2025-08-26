import Item from "./item"

function Lista (){
    return(
        <>

        <h1>Melhores albuns </h1>

            <h2>Freudian</h2>
            <ul>
                <Item 
                genero='R&B' 
                dataLancamento='25 de agosto de 2017' 
                artista= 'Daniel Caesar'
                gravadora=' HV Recordings'
                />
                
            </ul>
            <br />
            <br />
             <h2>Apesar dos Pesares</h2>

            <ul>
                <Item 
                genero=' Hip-Hop/rap' 
                dataLancamento='20 de maio de 2023' 
                artista='Pluglip'
                gravadora='Pluglip'
                />  
            </ul>
            <br />
            <br />

            <h2>Igor</h2>
            <ul>
                <Item 
                genero='Hip hop, Funk, Rhythm and blues, Neo soul' 
                dataLancamento='17 de maio de 2019' 
                artista='Tyler, the Creator'
                gravadora='Columbia Records'
                />  
            </ul>
            <br />
            <br />

            <h2>Calzone Tapes 3</h2>
            <ul>
                <Item 
                genero='Hip-Hop/rap' 
                dataLancamento='19 de novembro de 2021' 
                artista='Recayd Mob'
                gravadora='Recayd'
                />  
            </ul>
            <br />
            <br />

             <h2>Escola De Trap</h2>
            <ul>
                <Item 
                genero='Hip-Hop/rap' 
                dataLancamento='22 de março de 2024' 
                artista='Os Nana'
                gravadora='RHED / OLYMPUS PROJECTS'
                />  
            </ul>
            <br />
            <br />

             <h2>0.1 Flaws and All</h2>
            <ul>
                <Item 
                genero='Indie rock' 
                dataLancamento='20 de abril de 2023' 
                artista='Wave to Earth'
                gravadora='WAVY'
                />  
            </ul>
            <br />
            <br />

             <h2>Heaven Knows</h2>
            <ul>
                <Item 
                genero='UK Garage, bedroom pop' 
                dataLancamento='10 de novembro de 2023' 
                artista=' PinkPantheress '
                gravadora='Warner UK'
                />  
            </ul>
            <br />
            <br />

             <h2>CAOS</h2>
            <ul>
                <Item 
                genero='Hip-Música regional brasileira, Hip-Hop/rap/' 
                dataLancamento='23 de setembro de 2024' 
                artista='Alee'
                gravadora=' ALEE'
                />  
            </ul>
            <br />
            <br />

             <h2>Trap The Fato Deluxe</h2>
            <ul>
                <Item 
                genero='R&B/soul, Pop, Hip-Hop/rap' 
                dataLancamento='6 de outubro de 2023' 
                artista='Derek'
                gravadora='Universal Music Group'
                />  
            </ul>
            <br />
            <br />

             <h2>Sou Rock N' Roll</h2>
            <ul>
                <Item 
                genero='R&B/soul, Pop, Hip-Hop/rap' 
                dataLancamento='6 de dezembro de 2019' 
                artista='Dfideliz'
                gravadora=' White Monkey Rec'
                />  
            </ul>
          

</>
            )
            }

export default Lista;