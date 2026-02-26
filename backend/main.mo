import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";

actor {
  type VastuInput = {
    mainEntrance : Text;
    kitchen : Text;
    masterBedroom : Text;
    livingRoom : Text;
    poojaRoom : Text;
    toilet : Text;
    balcony : Text;
    staircase : Text;
    openArea : Text;
  };

  type FieldResult = {
    field : Text;
    value : Text;
    evaluation : Text;
    points : Int;
  };

  type EvaluationResult = {
    results : [FieldResult];
    totalScore : Nat;
    status : Text;
  };

  type Lead = {
    name : Text;
    phone : Text;
    email : Text;
  };

  let leads = Map.empty<Principal, Lead>();

  func evaluateField(field : Text, value : Text) : FieldResult {
    let ideal = "Ideal";
    let neutral = "Neutral";
    let negative = "Negative";

    switch (field) {
      case ("Main Entrance") {
        switch (value) {
          case ("North") { { field; value; evaluation = ideal; points = 10 } };
          case ("East") { { field; value; evaluation = ideal; points = 10 } };
          case ("West") { { field; value; evaluation = neutral; points = 5 } };
          case ("South") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Kitchen") {
        switch (value) {
          case ("South-East") { { field; value; evaluation = ideal; points = 10 } };
          case ("North-West") { { field; value; evaluation = neutral; points = 5 } };
          case ("North-East") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Master Bedroom") {
        switch (value) {
          case ("South-West") { { field; value; evaluation = ideal; points = 10 } };
          case ("North-East") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Living Room") {
        switch (value) {
          case ("North-East") { { field; value; evaluation = ideal; points = 10 } };
          case ("South-West") { { field; value; evaluation = neutral; points = 5 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Pooja Room") {
        switch (value) {
          case ("North-East") { { field; value; evaluation = ideal; points = 10 } };
          case ("South-West") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Toilet") {
        switch (value) {
          case ("North-East") { { field; value; evaluation = negative; points = -10 } };
          case ("South-West") { { field; value; evaluation = neutral; points = 5 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Balcony") {
        switch (value) {
          case ("East") { { field; value; evaluation = ideal; points = 10 } };
          case ("West") { { field; value; evaluation = neutral; points = 5 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Staircase") {
        switch (value) {
          case ("South") { { field; value; evaluation = ideal; points = 10 } };
          case ("North-East") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case ("Open Area") {
        switch (value) {
          case ("North-East") { { field; value; evaluation = ideal; points = 10 } };
          case ("South-West") { { field; value; evaluation = negative; points = -10 } };
          case (_) { { field; value; evaluation = neutral; points = 5 } };
        };
      };
      case (_) { { field; value; evaluation = neutral; points = 5 } };
    };
  };

  func calculateScore(results : [FieldResult]) : Nat {
    let total = results.foldLeft(
      0 : Int,
      func(acc, result) { acc + result.points },
    );

    func clamp(x : Int) : Nat {
      if (x < 0) { return 0 };
      if (x > 100) { return 100 };
      x.toNat();
    };

    switch (total) {
      case (0) { 0 };
      case (_) { clamp(total) };
    };
  };

  func getStatus(score : Nat) : Text {
    if (score >= 80) {
      "Excellent Vastu";
    } else if (score >= 60) {
      "Good with Minor Corrections";
    } else if (score >= 40) {
      "Needs Improvement";
    } else {
      "Major Vastu Issues";
    };
  };

  public query ({ caller }) func getLeads() : async [(Principal, Lead)] {
    leads.toArray();
  };

  public shared ({ caller }) func evaluateVastu(input : VastuInput) : async EvaluationResult {
    let results = [
      evaluateField("Main Entrance", input.mainEntrance),
      evaluateField("Kitchen", input.kitchen),
      evaluateField("Master Bedroom", input.masterBedroom),
      evaluateField("Living Room", input.livingRoom),
      evaluateField("Pooja Room", input.poojaRoom),
      evaluateField("Toilet", input.toilet),
      evaluateField("Balcony", input.balcony),
      evaluateField("Staircase", input.staircase),
      evaluateField("Open Area", input.openArea),
    ];

    let totalScore = calculateScore(results);
    let status = getStatus(totalScore);

    {
      results;
      totalScore;
      status;
    };
  };

  public shared ({ caller }) func submitLead(name : Text, phone : Text, email : Text) : async () {
    let lead : Lead = { name; phone; email };
    switch (leads.get(caller)) {
      case (?_) { Runtime.trap("Lead already exists") };
      case (null) {
        leads.add(caller, lead);
      };
    };
  };

  public query ({ caller }) func getLead() : async Lead {
    switch (leads.get(caller)) {
      case (null) { Runtime.trap("This lead does not exist.") };
      case (?lead) { lead };
    };
  };

  public query ({ caller }) func hasLead() : async Bool {
    leads.containsKey(caller);
  };
};
