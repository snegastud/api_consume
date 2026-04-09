
service apiconsume{
  type Location{
    name:String;
    latitude  : Double;
    longitude : Double;
  }
  function getstate(stateCode:String) returns many Location;
}
