import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type PropertyType = {
    #house;
    #apartment;
    #unit;
  };

  type ServiceType = {
    #bondCleaning;
    #carpetCleaning;
    #ovenCleaning;
    #windowCleaning;
    #bathroomCleaning;
    #fullBondClean;
  };

  type QuoteRequest = {
    customerName : Text;
    email : Text;
    phone : Text;
    propertyAddress : Text;
    propertyType : PropertyType;
    bedrooms : Nat;
    bathrooms : Nat;
    serviceType : ServiceType;
    preferredDate : Text;
    message : Text;
  };

  let quoteRequests = Map.empty<Principal, QuoteRequest>();

  public shared ({ caller }) func submitQuoteRequest(quote : QuoteRequest) : async () {
    if (quoteRequests.containsKey(caller)) {
      Runtime.trap("You have already submitted a quote request.");
    };
    quoteRequests.add(caller, quote);
  };

  public query ({ caller }) func getAllQuoteRequests() : async [QuoteRequest] {
    if (quoteRequests.isEmpty()) {
      Runtime.trap("No quote requests found.");
    };
    quoteRequests.values().toArray();
  };
};
