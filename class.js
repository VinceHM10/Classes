/* ECMAScript 6 provides a syntax 2 create objects (as many objects of a given type as we need) using d Class and New keywords (as an alternative to prototypes and constructors previously used).
What is a class? Template that we can use to create a particular type of object. 
An important component of a class is d Constructor => a function invoked when creating an object based on d class. It is used to initiate a new object.
Why another method for creating objects? 
2 main reasons:
- Inheritance 
- JS didn't allow us to directly define properties in d body of d class (only methods were) and we couldn't create private fields (invisible outside d object, and created on d basis of d class). Added it officially in ECMAScript 2022 (ES13)*/
// 1 - Starting point: a constructor function that creates a Vehicle object
let VehicleV = function (id, latitude, longitude) {
    this.setPosition = function (latitude, longitude) {
        this.time = Date.now();
        this.latitude = latitude;
        this.longitude = longitude;
    };
    this.id = id;
    this.status = "busy guv!!!";
    this.time = Date.now();
    this.latitude = latitude;
    this.longitude = longitude;
};
/* 2 - Improving d way d arguments are passed on to d constructor and to d setPosition ().
To avoid ambiguities, mistakes and errors when passing arguments to d constructor, I create an object with only 1 single argument*/
let Vehicle = function (initialData) {
        let { id, latitude, longitude } = initialData; // destructuring assignment => each field of such an object must have a name, and d order is irrelevant
        this.setPosition = function (latitude, longitude) {
            this.time = Date.now();
            this.latitude = latitude;
            this.longitude = longitude;
        };
        this.id = id;
        this.status = "crafting!!!";
        // this.time = Date.now();
        // this.latitude = latitude;
        // this.longitude = longitude;
        this.setPosition(latitude, longitude); // to avoid d redundancy of d previous 3 lines!
};
let vehicle1 = new Vehicle({ id:"AB1234", latitude: 59.358615, longitude:17.947589}); // new operator
let vehicle2 = new Vehicle({ latitude: 59.358600, longitude:17.947560, id:"AB1235"}); // ({})!!!
vehicle1.setPosition(59.367647, 18.213451);
console.log(vehicle1);
console.log(vehicle2);

// 3 - Further and final improvement
let VehicleA = function ({ id, latitude, longitude }) { // destructuring assignment (next repo on github - JSA#4)
    this.setPosition = function ({ latitude, longitude }) {
        this.time = Date.now();
        this.latitude = latitude;
        this.longitude = longitude;
    };
    this.getPosition = function () {
        return {
            latitude: this.latitude,
            longitude: this.longitude
        };
    };
    this.id = id;
    this.status = "@studio recording!!!";
    this.setPosition({ latitude, longitude });
};
let vehicle1A = new VehicleA({ id:"AB0001", latitude: 59.358615, longitude:17.947589});
let vehicle2A = new VehicleA({ latitude: 59.358615, longitude:17.947589, id:"AB0002"});
console.log(vehicle1A);
console.log(vehicle2A);

/* Now that I have a ready-made example of a constructor function (with which I have created 2 test objects), all I have to do is make it into a class.
- Adding a public and a private property 
- Introducing d new keyword class + constructor: */
class VehicleX { // class name starts with a capital letter - methods in d classes are not separated by commas!!!
    status = "busy with my girl guv!!!"; // declaring a property directly in d body of d class
    #longitude; // declaring a private property with d # sign - it is not accessible outside d class, but only inside d class
    constructor({ id, latitude, longitude }) { // all d properties are defined in d constructor
        this.id = id;
        // this.status = "busy with my girl guv!!!";
        this.setPosition({ latitude, longitude })
    };
    setPosition ({ latitude, longitude }) { // could use set position({ latitude, longitude }) { ... } - setter
        this.time = Date.now();
        this.latitude = latitude;
        this.#longitude = longitude;
    };
    getPosition () { // could use get position() { ... } - getter
        return {
            latitude: this.latitude,
            longitude: this.#longitude 
        };
    };
    info () {
        console.log("24 hours!!!")
    };
    /* Static method- it happens quite often that we have to create tool methods that will operate on several objects of a given type (that is, instances of a class).
    Such a method is logically not related to a single object (or instance), but to d type of this object. Therefore it shouldn't be placed inside d object.*/
    static isSameId(v1, v2) { 
        return v1.id === v2.id;
    };
};
let vehicle1X = new VehicleX({ id:"AB2234", latitude: 59.358601, longitude:17.947589});
let vehicle2X = new VehicleX({latitude: 59.358602, longitude: 17.947592, id: "AB2235",});
let vehicle3X = new VehicleX({id: "AB2236", longitude: 17.999999, latitude: 59.358603,});
let vehicle4X = new VehicleX({id: "AB2236", longitude: 17.999999, latitude: 59.358603,}); // same istance in order to test d static m()
vehicle1X.setPosition({longitude: 18.112233, latitude: 59.387714})
vehicle1X.info();
console.log(vehicle1X.getPosition());
console.log(vehicle1X.constructor.name);
console.log(vehicle1X.status);
// console.log(vehicle1X.#longitude); // testing private property: SyntaxError - property field must be declared in an enclosing class / not accessible outside class "Vehicle" => it does work!!!
console.log(VehicleX.isSameId(vehicle1X, vehicle2X)); // false
console.log(VehicleX.isSameId(vehicle1X, vehicle3X)); // false
console.log(VehicleX.isSameId(vehicle3X, vehicle4X)); // true

/* Inheritance / Extending
extends keyword - used to create a class that is a child of another class (base class or super class), without modifying it!!!*/
class Bus extends VehicleX { 
    constructor({ seats, id, latitude, longitude }) {
        // super keyword - used in d inheritance of classes to call d constructor of d base class
        super({ id, latitude, longitude });
        this.seats = seats;
    };
    otherInfo () {
        console.log(`Seats available: ${this.seats}`);
    };
    importantInfo  () {
        console.log("Lazieee Merdaaaaa!!!");
    }
    // Shadowing - when in a new class I have defined a method with d same name as d method defined in d base class
    info () {
        super.info(); // super keyword to access d base class fields from inside d new methods
    };
};
let bus = new Bus({ seats: 30, longitude: 20.000001, latitude: 60.000002, id:"V007" });
bus.info();
bus.otherInfo();
bus.importantInfo();
console.log(bus.getPosition());
console.log(bus.seats);
console.log(bus.id);
console.log(bus.status);

// My class
class spaceShuttle {
    constructor(targetPlanet) {
        this.targetPlanet = targetPlanet; 
    };
};
/* I could have created this class using d constructor function. Classes are just syntactictal sugar over existing prototyped base inheritance (most, but not all) => more convinient wrapper for d programmer
var spaceShuttle = function(targetPlanet) {
    this.targetPlanet = targetPlanet;
};*/
var zeus = new spaceShuttle("Jupiter");// older way to create an object with d new keyword, which instantiates an object
console.log(zeus);
console.log(zeus.targetPlanet);

// Create 1
function musicClass() {
    class Master {
        constructor(name) {
            this.name = name;
        }
    };
    return Master;
};
const Master = musicClass(); // set d variable to musicClass() which will return a Master class
const dj = new Master("AFX Twin");
console.log(dj);
console.log(dj.name);

// You often want to obtain values from d object and set a value of a property within an object => GETTER and SETTER
function DJ(){
    class Masters {
        constructor(producers = []) {
            this.producers = Array.isArray(producers) ? [...producers] : [producers];
        };
        // GETTER: d value of an object's private variable to d user, without d user directly accessing d private variable
        get crafter() {
            return this.producers;
        };
        // SETTER
        set crafter(newProducers) {
            this.producers = Array.isArray(newProducers) ? [...newProducers] : [newProducers];
        };
        // method to add fellow producers
        addProducer(producer) {
            this.producers.push(producer);
        };
    };
    return Masters;
};
const Masters = DJ(); // DJ class is gonna return d Masters object
const producers = new Masters("Vinz");
producers.addProducer("HyperMad");
producers.addProducer("DD");
console.log(producers);
console.log(producers.crafter);
