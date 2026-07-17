//Procesamiento de vectores

/*
Función 1: Ordenar un array de vectores de menor a mayor
Algoritmo:
1.- Crear un array vacío para almacenar los vectores ordenados.
2.- Recorrer el array de vectores original.
3.- Buscar el valor más pequeño en el array original y colocarlo en la primera posición del array ordenado.
4.- Repetir el paso 3 para los valores restantes hasta que todos los vectores estén ordenados.
*/
function ordenarMenor(vector){
    //Creamos una copia del array original para no modificarlo
    let vectores = [...vector];
    console.log(vectores);
    // 1.- Creamos nuestro array ordenado vacío
    let orderedArray = [];
    //Este índice nos permitirá detectar la posición del valor más pequeño en el array original, para eliminarlo
    let indice = 0;
    while (vectores.length > 0) {
        i = 0;
        //2.- En este ciclo, recorreremos el array ya ordenado, y nos permitirá añadir el valor menor
        let añadido = vectores[0];
        for (let j = 0; j < vectores.length; j++) {
            //2.- En este ciclo, recorreremos el array de vectores y buscaremos el valor más pequeño en cada iteración para colocarlo en la posición 
            //correspondiente del array ordenado.
            if(añadido >= vectores[j]){
                //Si el valor del vector es menor que el valor del array ordenado, lo añadimos en la posición correspondiente.
                añadido = vectores[j]; 
                indice = j;
            }
        }
        //3.-Eliminamos el valor del array original para que no se repita en el array ordenado.
        vectores.splice(indice, 1);
        //Añadimos el valor al array ordenado.
        console.log("Añadido: " + añadido);
        orderedArray.push(añadido);
        i++;
    }
    console.log(orderedArray);
    return orderedArray;
}
console.log("Ordenar de menor a mayor");
let a = [5, 3, 8, 1, 2, 5, 3, 4, 2, 4, 3, 2, 1, 5, 6, 7, 8, 9, 10];
let ordenado =ordenarMenor(a);
console.log(ordenado);
console.log(a);

/*
Función 2: Sumar elementos de un array de vectores
Algoritmo:
1.- Crear una variable para almacenar la suma de los elementos. 
2.- Recorrer el array de vectores original.
3.- Sumar cada elemento del array al valor de la variable de suma.
4.- Devolver el valor de la suma.
*/

function sumarElementos(vector){
    //1.- Creamos una variable para almacenar la suma de los elementos.
    let suma = 0;      
    for (let i = 0; i < vector.length; i++) {
        //2.- Recorrer el array de vectores original.
        suma += vector[i]; //3.- Sumar cada elemento del array al valor de la variable de suma.
    }
    return suma;
}

/*  
Función 3: Calcular el promedio de un array de vectores
Algoritmo:
1.- Crear una variable para almacenar la suma de los elementos. 
2.- Recorrer el array de vectores original.
3.- Sumar cada elemento del array al valor de la variable de suma.
4.- Dividir la suma entre el número de elementos del array para obtener el promedio.
5.- Devolver el valor del promedio.
*/
function calcularPromedio(vector){
    //1.- Creamos una variable para almacenar la suma de los elementos.
    let suma = 0;      
    for (let i = 0; i < vector.length; i++) {
        //2.- Recorrer el array de vectores original.
        suma += vector[i]; //3.- Sumar cada elemento del array al valor de la variable de suma.
    }
    //4.- Dividir la suma entre el número de elementos del array para obtener el promedio.
    let promedio = suma / vector.length;
    return promedio; //5.- Devolver el valor del promedio.
}

//Podemos hacer el mismo código simplificando las funciones con arrow functions y métodos de array como reduce y sort.
const sumado = vector => vector.reduce((acc, curr) => acc + curr, 0);
const ordenador = vector => vector.sort((a, b) => a - b);
console.log("Suma de elementos: " + sumado(a));
console.log("Promedio de elementos: " + calcularPromedio(a));
console.log("Ordenar de menor a mayor: " + ordenarMenor(a));
console.log("Ordenar de menor a mayor (usando sort): " + ordenador(a));

