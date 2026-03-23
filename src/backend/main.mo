import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Kept for upgrade compatibility (was stable in previous version)
  stable var adminClaimed = true;

  // Hardcoded admin principal
  let ADMIN_PRINCIPAL : Principal = Principal.fromText("c2zhr-ynwr6-qregq-sbwbh-kb3tw-bpoil-edos3-e2es4-3s5t3-rtk62-gqe");

  // Register the admin principal on every startup
  accessControlState.userRoles.remove(ADMIN_PRINCIPAL);
  accessControlState.userRoles.add(ADMIN_PRINCIPAL, #admin);
  accessControlState.adminAssigned := true;

  // -----------   Menu Item Store   -----------
  type MenuItem = {
    name : Text;
    description : Text;
    category : Text;
    price : Float;
    imageUrl : ?Text;
  };

  var currentMenuId = 0;
  let menuItems = Map.empty<Nat, MenuItem>();

  // -----------   Service Store   -----------
  type Service = {
    title : Text;
    description : Text;
    icon : Text;
    order : Nat;
  };

  module Service {
    public func compare(s1 : Service, s2 : Service) : Order.Order {
      Nat.compare(s1.order, s2.order);
    };
  };

  var currentServiceId = 0;
  let services = Map.empty<Nat, Service>();

  // -----------   Gallery Store   -----------
  type GalleryPhoto = {
    caption : Text;
    image : Storage.ExternalBlob;
    order : Nat;
  };

  module GalleryPhoto {
    public func compare(p1 : GalleryPhoto, p2 : GalleryPhoto) : Order.Order {
      Nat.compare(p1.order, p2.order);
    };
  };

  var currentPhotoId = 0;
  let photos = Map.empty<Nat, GalleryPhoto>();

  // -----------   Testimonial Store   -----------
  type Testimonial = {
    authorName : Text;
    authorRole : Text;
    quote : Text;
    rating : Nat;
  };

  var currentTestimonialId = 0;
  let testimonials = Map.empty<Nat, Testimonial>();

  // -----------   Booking Inquiry Store   -----------
  type BookingInquiry = {
    name : Text;
    email : Text;
    eventDate : Text;
    guestCount : Nat;
    message : Text;
  };

  var currentBookingId = 0;
  let bookingInquiries = Map.empty<Nat, BookingInquiry>();

  // -----------   Menu Item Functions   -----------
  public shared ({ caller }) func addMenuItem(item : MenuItem) : async Nat {
    verifyIsAdmin(caller);
    let id = currentMenuId;
    menuItems.add(id, item);
    currentMenuId += 1;
    id;
  };

  public shared ({ caller }) func updateMenuItem(id : Nat, item : MenuItem) : async () {
    verifyIsAdmin(caller);
    if (not menuItems.containsKey(id)) { Runtime.trap("MenuItem does not exist") };
    menuItems.remove(id);
    menuItems.add(id, item);
  };

  public shared ({ caller }) func deleteMenuItem(id : Nat) : async () {
    verifyIsAdmin(caller);
    if (not menuItems.containsKey(id)) { Runtime.trap("MenuItem does not exist") };
    menuItems.remove(id);
  };

  public query ({ caller }) func getAllMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query ({ caller }) func getMenuItem(id : Nat) : async MenuItem {
    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("MenuItem does not exist") };
      case (?item) { item };
    };
  };

  // -----------   Service Functions   -----------
  public shared ({ caller }) func addService(service : Service) : async Nat {
    verifyIsAdmin(caller);
    let id = currentServiceId;
    services.add(id, service);
    currentServiceId += 1;
    id;
  };

  public shared ({ caller }) func updateService(id : Nat, service : Service) : async () {
    verifyIsAdmin(caller);
    if (not services.containsKey(id)) { Runtime.trap("Service does not exist") };
    services.remove(id);
    services.add(id, service);
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    verifyIsAdmin(caller);
    if (not services.containsKey(id)) { Runtime.trap("Service does not exist") };
    services.remove(id);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray().sort();
  };

  public query ({ caller }) func getService(id : Nat) : async Service {
    switch (services.get(id)) {
      case (null) { Runtime.trap("Service does not exist") };
      case (?service) { service };
    };
  };

  // -----------   Gallery Functions   -----------
  public shared ({ caller }) func addPhoto(photo : GalleryPhoto) : async Nat {
    verifyIsAdmin(caller);
    let id = currentPhotoId;
    photos.add(id, photo);
    currentPhotoId += 1;
    id;
  };

  public shared ({ caller }) func updatePhoto(id : Nat, photo : GalleryPhoto) : async () {
    verifyIsAdmin(caller);
    if (not photos.containsKey(id)) { Runtime.trap("Photo does not exist") };
    photos.remove(id);
    photos.add(id, photo);
  };

  public shared ({ caller }) func deletePhoto(id : Nat) : async () {
    verifyIsAdmin(caller);
    if (not photos.containsKey(id)) { Runtime.trap("Photo does not exist") };
    photos.remove(id);
  };

  public query ({ caller }) func getAllPhotos() : async [GalleryPhoto] {
    photos.values().toArray().sort();
  };

  public query ({ caller }) func getPhoto(id : Nat) : async GalleryPhoto {
    switch (photos.get(id)) {
      case (null) { Runtime.trap("Photo does not exist") };
      case (?photo) { photo };
    };
  };

  // -----------   Testimonial Functions   -----------
  public shared ({ caller }) func addTestimonial(testimonial : Testimonial) : async Nat {
    verifyIsAdmin(caller);
    let id = currentTestimonialId;
    testimonials.add(id, testimonial);
    currentTestimonialId += 1;
    id;
  };

  public shared ({ caller }) func updateTestimonial(id : Nat, testimonial : Testimonial) : async () {
    verifyIsAdmin(caller);
    if (not testimonials.containsKey(id)) { Runtime.trap("Testimonial does not exist") };
    testimonials.remove(id);
    testimonials.add(id, testimonial);
  };

  public shared ({ caller }) func deleteTestimonial(id : Nat) : async () {
    verifyIsAdmin(caller);
    if (not testimonials.containsKey(id)) { Runtime.trap("Testimonial does not exist") };
    testimonials.remove(id);
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  public query ({ caller }) func getTestimonial(id : Nat) : async Testimonial {
    switch (testimonials.get(id)) {
      case (null) { Runtime.trap("Testimonial does not exist") };
      case (?testimonial) { testimonial };
    };
  };

  // -----------   Booking Inquiry Functions   -----------
  public shared ({ caller }) func submitBookingInquiry(inquiry : BookingInquiry) : async Nat {
    let id = currentBookingId;
    bookingInquiries.add(id, inquiry);
    currentBookingId += 1;
    id;
  };

  public query ({ caller }) func getAllBookingInquiries() : async [BookingInquiry] {
    verifyIsAdmin(caller);
    toBookingInquiryIter().toArray();
  };

  public query ({ caller }) func getBookingInquiry(id : Nat) : async BookingInquiry {
    verifyIsAdmin(caller);
    switch (bookingInquiries.get(id)) {
      case (null) { Runtime.trap("BookingInquiry does not exist") };
      case (?inquiry) { inquiry };
    };
  };

  func toBookingInquiryIter() : Iter.Iter<BookingInquiry> {
    bookingInquiries.values();
  };

  // -----------   Helper Functions   -----------
  func verifyIsAdmin(caller : Principal) {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (accessControlState.userRoles.get(caller)) {
      case (?(#admin)) {};
      case (_) {
        Runtime.trap("Unauthorized: Only admins can perform this action");
      };
    };
  };
};
