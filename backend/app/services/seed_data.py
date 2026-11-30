from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from backend.app.models.models import Team, Player, Match, PlayerStatistic, MatchEvent

def seed_database_defaults(db: Session):
    """
    Populates sample sports teams, athletes, and matches for all 5 sports
    if the database is currently empty.
    """
    if db.query(Match).count() > 0:
        return  # Already seeded

    # 1. Kho-Kho Teams & Players
    team_kk1 = Team(name="Pune Warriors", sport="Kho-Kho", coach_name="Anil Gavaskar")
    team_kk2 = Team(name="Mumbai Titans", sport="Kho-Kho", coach_name="Sunil Patil")
    db.add_all([team_kk1, team_kk2])
    db.flush()

    p_kk1 = Player(team_id=team_kk1.id, name="Rahul Shinde", jersey_number=7, role_position="Active Chaser")
    p_kk2 = Player(team_id=team_kk1.id, name="Amit Patil", jersey_number=10, role_position="Sitting Chaser")
    p_kk3 = Player(team_id=team_kk2.id, name="Vikram Joshi", jersey_number=4, role_position="Defender #1")
    p_kk4 = Player(team_id=team_kk2.id, name="Suresh Raina", jersey_number=8, role_position="Defender #2")
    db.add_all([p_kk1, p_kk2, p_kk3, p_kk4])
    db.flush()

    match_kk = Match(
        name="State Kho-Kho Championship Finals",
        sport="Kho-Kho",
        team_a_id=team_kk1.id,
        team_b_id=team_kk2.id,
        match_date=datetime.now(timezone.utc) - timedelta(hours=2),
        location="Shivaji Sports Complex, Pune",
        status="analyzed"
    )
    db.add(match_kk)
    db.flush()

    # Add Player Statistics for Kho-Kho
    stat1 = PlayerStatistic(match_id=match_kk.id, player_id=p_kk1.id, total_distance_m=1420.5, avg_speed_kmh=14.8, max_speed_kmh=23.4, active_duration_sec=185.0, inactive_duration_sec=45.0, is_calibrated=True)
    stat2 = PlayerStatistic(match_id=match_kk.id, player_id=p_kk2.id, total_distance_m=1180.2, avg_speed_kmh=13.2, max_speed_kmh=21.0, active_duration_sec=160.0, inactive_duration_sec=70.0, is_calibrated=True)
    stat3 = PlayerStatistic(match_id=match_kk.id, player_id=p_kk3.id, total_distance_m=1650.8, avg_speed_kmh=15.6, max_speed_kmh=24.8, active_duration_sec=205.0, inactive_duration_sec=25.0, is_calibrated=True)
    stat4 = PlayerStatistic(match_id=match_kk.id, player_id=p_kk4.id, total_distance_m=940.0, avg_speed_kmh=12.4, max_speed_kmh=20.2, active_duration_sec=140.0, inactive_duration_sec=90.0, is_calibrated=True)
    db.add_all([stat1, stat2, stat3, stat4])

    event_kk = MatchEvent(
        match_id=match_kk.id,
        event_type="potential_touch_out",
        timestamp=14.2,
        description="Close proximity between Active Chaser #7 (Rahul Shinde) and Defender #4 (Vikram Joshi) near cross-lane 4.",
        is_coach_verified=False
    )
    db.add(event_kk)

    # 2. Football Match
    team_fb1 = Team(name="Strikers FC", sport="Football", coach_name="Marco Silva")
    team_fb2 = Team(name="Dynamo United", sport="Football", coach_name="Roberto Martinez")
    db.add_all([team_fb1, team_fb2])
    db.flush()

    match_fb = Match(
        name="Inter-College Football Derby",
        sport="Football",
        team_a_id=team_fb1.id,
        team_b_id=team_fb2.id,
        match_date=datetime.now(timezone.utc) - timedelta(days=1),
        location="City Stadium",
        status="analyzed"
    )
    db.add(match_fb)

    # 3. Basketball Match
    team_bb1 = Team(name="Hoopers Club", sport="Basketball", coach_name="Steve Kerr")
    team_bb2 = Team(name="Lakers XI", sport="Basketball", coach_name="Phil Jackson")
    db.add_all([team_bb1, team_bb2])
    db.flush()

    match_bb = Match(
        name="Regional Basketball Semis",
        sport="Basketball",
        team_a_id=team_bb1.id,
        team_b_id=team_bb2.id,
        match_date=datetime.now(timezone.utc) - timedelta(days=2),
        location="Indoor Arena 2",
        status="analyzed"
    )
    db.add(match_bb)

    # 4. Volleyball Match
    team_vb1 = Team(name="Delhi Spikers", sport="Volleyball", coach_name="Karch Kiraly")
    team_vb2 = Team(name="Chennai Aces", sport="Volleyball", coach_name="Bernardo Rezende")
    db.add_all([team_vb1, team_vb2])
    db.flush()

    match_vb = Match(
        name="National Volleyball Invitational",
        sport="Volleyball",
        team_a_id=team_vb1.id,
        team_b_id=team_vb2.id,
        match_date=datetime.now(timezone.utc) - timedelta(days=4),
        location="Central Hall",
        status="analyzed"
    )
    db.add(match_vb)

    # 5. Cricket Match
    team_cr1 = Team(name="Royal Stars", sport="Cricket", coach_name="Rahul Dravid")
    team_cr2 = Team(name="Apex Warriors", sport="Cricket", coach_name="Gary Kirsten")
    db.add_all([team_cr1, team_cr2])
    db.flush()

    match_cr = Match(
        name="T20 Club Cricket Trophy",
        sport="Cricket",
        team_a_id=team_cr1.id,
        team_b_id=team_cr2.id,
        match_date=datetime.now(timezone.utc) - timedelta(days=6),
        location="Green Park Oval",
        status="analyzed"
    )
    db.add(match_cr)

    db.commit()
