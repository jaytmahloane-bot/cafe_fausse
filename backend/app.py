import random
import re
from datetime import datetime

from flask import Flask, jsonify, request
from flask_cors import CORS

from config import Config
from models import Customer, Reservation, db

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    CORS(app)

    with app.app_context():
        db.create_all()

    register_routes(app)
    return app


def register_routes(app):
    @app.route("/api/health", methods=["GET"])
    def health():
        return jsonify({"status": "ok"})

    # ------------------------------------------------------------------
    # FR-6, FR-7, FR-8, FR-9: Reservation submission
    # ------------------------------------------------------------------
    @app.route("/api/reservations", methods=["POST"])
    def create_reservation():
        data = request.get_json(silent=True) or {}

        customer_name = (data.get("customer_name") or "").strip()
        email = (data.get("email") or "").strip()
        phone_number = (data.get("phone_number") or "").strip() or None
        time_slot_raw = (data.get("time_slot") or "").strip()
        guests = data.get("guests")

        # --- Validation (FR-7) ---
        errors = {}
        if not customer_name:
            errors["customer_name"] = "Name is required."
        if not email or not EMAIL_RE.match(email):
            errors["email"] = "A valid email address is required."
        if not time_slot_raw:
            errors["time_slot"] = "Please choose a date and time."
        else:
            try:
                time_slot = datetime.fromisoformat(time_slot_raw)
            except ValueError:
                errors["time_slot"] = "Time slot format is invalid."
        try:
            guests = int(guests)
            if guests < 1 or guests > 20:
                errors["guests"] = "Number of guests must be between 1 and 20."
        except (TypeError, ValueError):
            errors["guests"] = "Number of guests must be a number."

        if errors:
            return jsonify({"success": False, "errors": errors}), 400

        time_slot = datetime.fromisoformat(time_slot_raw)

        # --- Table availability check (FR-8) ---
        total_tables = app.config["TOTAL_TABLES"]
        booked = {
            r.table_number
            for r in Reservation.query.filter_by(time_slot=time_slot).all()
        }

        if len(booked) >= total_tables:
            return (
                jsonify(
                    {
                        "success": False,
                        "message": (
                            "Sorry, we are fully booked for that time slot. "
                            "Please choose another time."
                        ),
                    }
                ),
                409,
            )

        available_tables = [t for t in range(1, total_tables + 1) if t not in booked]
        assigned_table = random.choice(available_tables)

        # --- Persist customer (create or reuse by email) ---
        customer = Customer.query.filter_by(email=email).first()
        if customer is None:
            customer = Customer(
                customer_name=customer_name,
                email=email,
                phone_number=phone_number,
                newsletter_signup=False,
            )
            db.session.add(customer)
            db.session.flush()  # obtain customer_id before commit
        else:
            customer.customer_name = customer_name
            if phone_number:
                customer.phone_number = phone_number

        reservation = Reservation(
            customer_id=customer.customer_id,
            time_slot=time_slot,
            table_number=assigned_table,
        )
        db.session.add(reservation)
        db.session.commit()

        return (
            jsonify(
                {
                    "success": True,
                    "message": (
                        f"Reservation confirmed! Table {assigned_table} has been "
                        f"reserved for {guests} guest(s) at "
                        f"{time_slot.strftime('%B %d, %Y %I:%M %p')}."
                    ),
                    "reservation": reservation.to_dict(),
                }
            ),
            201,
        )

    @app.route("/api/reservations", methods=["GET"])
    def list_reservations():
        """Utility endpoint used to verify DB state during the demo."""
        reservations = Reservation.query.order_by(Reservation.time_slot).all()
        return jsonify([r.to_dict() for r in reservations])

    # ------------------------------------------------------------------
    # FR-15, FR-16: Newsletter signup
    # ------------------------------------------------------------------
    @app.route("/api/newsletter", methods=["POST"])
    def newsletter_signup():
        data = request.get_json(silent=True) or {}
        email = (data.get("email") or "").strip()
        name = (data.get("name") or "").strip() or "Newsletter Subscriber"

        if not email or not EMAIL_RE.match(email):
            return (
                jsonify({"success": False, "errors": {"email": "A valid email is required."}}),
                400,
            )

        customer = Customer.query.filter_by(email=email).first()
        if customer is None:
            customer = Customer(
                customer_name=name,
                email=email,
                newsletter_signup=True,
            )
            db.session.add(customer)
        else:
            customer.newsletter_signup = True

        db.session.commit()

        return jsonify({"success": True, "message": "You're subscribed! Watch your inbox."}), 201

    @app.route("/api/customers", methods=["GET"])
    def list_customers():
        """Utility endpoint used to verify DB state during the demo."""
        customers = Customer.query.order_by(Customer.customer_id).all()
        return jsonify([c.to_dict() for c in customers])


app = create_app()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
