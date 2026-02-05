import { createStore } from "vuex";
let timer;
const resetdetails = [
  {
    name: "John Doe",
    hours: 35,
    career: ["Frontend", "Backend", "Fullstack"],
  },
  {
    name: "Max maxmillian",
    hours: 29,
    career: ["Fullstack", "Backend", "Career"],
  },
  { name: "Joshua Lokosu", hours: 32, career: ["Frontend", "Backend"] },
  {
    name: "Jonas schmedtian",
    hours: 15,
    career: ["Frontend", "Fullstack", "Career"],
  },
];
const store = createStore({
  state() {
    return {
      Coachlist: [],
      check: false,
      UserId: null,
      token: null,
      expiration: null,
      setLogout: false,

      maillength: false,
      contactReg: [],
      CoachDetails: [],
    };
  },
  mutations: {
    getcontact(state, payload) {
      const coachName = payload.name;

      const newCoach = state.CoachDetails.filter((el) => el.name === coachName);
      state.contactReg = 0;
      if (newCoach.length >= 0) {
        state.contactReg = newCoach;
      } else {
        console.log(newCoach + " not found");
      }
    },
    setData(state, payload) {
      // return (state.CoachDetails = payload);
      if (payload.length > 0) {
        return (state.CoachDetails = payload);
      } else {
        console.log("No coach found, resetting to default details.");
        return (state.CoachDetails = resetdetails);
      }
    },
    didLogout(state) {
      state.setLogout = true;
    },

    sendRequest(payload, state) {
      const mail = payload.mail;
      const message = payload.message;

      const request = {
        email: mail,
        message: message,
      };
      state.Coachlist.push(request);

      // console.log(state.Coachlist);
    },
    SetUser(state, payload) {
      state.UserId = payload.localId;
      state.token = payload.idToken;
      state.expiration = payload.expiresIn;
    },
    requested(state, payload) {
      state.Coachlist = payload;
      state.maillength = state.Coachlist.length > 0;
    },
    RegisterCoach(state, payload) {
      const newcoach = {
        name: payload.name,
        id: payload.name,
        hours: payload.hours,
        career: payload.career,
      };
      state.CoachDetails.push(newcoach);
    },
  },
  getters: {
    detail(state) {
      return state.CoachDetails;
    },
    contactReg(state) {
      return state.contactReg;
    },
    Coachmails(state) {
      return state.Coachlist;
    },
    setLogout(state) {
      return state.setLogout;
    },
    maillent(state) {
      return state.maillength;
    },
    UserId(state) {
      return state.UserId;
    },
    token(state) {
      return state.token;
    },
    authentification(state) {
      return !!state.token;
    },
  },
  actions: {
    getcoach(context) {
      context.commit("getcoach");
    },
    getcontact(context, payload) {
      context.commit("getcontact", payload);
    },

    async signUp(context, payload) {
      context.dispatch("auth", {
        ...payload,
        mode: "Signup",
      });
    },
    async loginIn(context, payload) {
      context.state.setLogout = false;
      context.dispatch("auth", {
        ...payload,
        mode: "Login",
      });
    },
    async auth(context, payload) {
      let url;
      if (payload.mode === "Login") {
        url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAbWHxFnz3eh2bfN_HUh6dUtTabX4qDGQg`;
      } else if (payload.mode === "Signup") {
        url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAbWHxFnz3eh2bfN_HUh6dUtTabX4qDGQg`;
      }
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: payload.email,
          password: payload.password,
          returnSecureToken: true,
        }),
      });
      const responseData = await response.json();
      // console.log(responseData);

      if (!response.ok) {
        const error = new Error(
          responseData.message || "Couldnt login correctly"
        );
        throw error;
      }
      // const expiresIn = +responseData.expiresIn * 1000;
      const expiresIn = 90000;

      const expirationDate = new Date().getTime() + expiresIn;
      localStorage.setItem("token", responseData.idToken);
      localStorage.setItem("UserId", responseData.localId);
      localStorage.setItem("expiration", expirationDate);

      const expiring = expirationDate - new Date().getTime();

      if (expiring < 0) {
        return;
      }

      timer = setTimeout(function () {
        context.dispatch("autoLogout");
      }, expiring);

      context.commit("SetUser", {
        idToken: responseData.idToken,
        localId: responseData.localId,
        expiresIn: expirationDate,
      });
    },
    async autoLogin(context) {
      // const token = localStorage.getItem("token");
      // const UserId = localStorage.getItem("UserId");
      // const expiration = localStorage.getItem("expiration");
      // if (!token || !UserId) {
      //   return;
      // }
      // const expiring = +expiration - new Date().getTime();
      // if (expiring < 0) {
      //   return;
      // }
      // timer = setTimeout(function () {
      //   context.dispatch("autoLogout");
      //   console.log("Auto logout triggered");
      // }, expiring);
      // if (token && UserId) {
      //   context.commit("SetUser", {
      //     idToken: token,
      //     localId: UserId,
      //     expiresIn: expiration,
      //   });
      // }
      const token = localStorage.getItem("token");
      const UserId = localStorage.getItem("UserId");
      const expiration = localStorage.getItem("expiration");
      context.state.setLogout = false;

      console.log("Stored expiration:", expiration);
      console.log("Current time:", new Date().getTime());

      if (!token || !UserId || !expiration) {
        console.log("Missing token/UserId/expiration");
        return;
      }

      const expiring = +expiration - new Date().getTime();

      if (expiring <= 0) {
        console.log("Token already expired.");
        return;
      }
      timer = setTimeout(function () {
        context.dispatch("autoLogout");
        console.log("Auto logout triggered");
      }, expiring);

      context.commit("SetUser", {
        idToken: token,
        localId: UserId,
        expiresIn: expiration,
      });
      // autoLogout(context) {
      //   localStorage.removeItem("token");
      //   localStorage.removeItem("UserId");
      //   context.commit("SetUser", {
      //     idToken: null,
      //     localId: null,
      //     expiresIn: null,
      //   });
    },
    async RegisterCoach(context, payload) {
      const coachID = context.getters.UserId;
      const token = context.getters.token;

      const coachData = {
        name: payload.name,
        id: payload.name,
        hours: payload.hours,
        career: payload.career,
      };

      const response = await fetch(
        `https://http-request-ce122-default-rtdb.firebaseio.com/coachData/${coachID}.json?auth=${token}`,

        {
          method: "POST",
          body: JSON.stringify(coachData),
        }
      );
      // const responseData = await response.json();
      // if (!response.ok) {
      //   const error = new Error(responseData.message || "Failed to fetch");
      //   throw error;
      // }
      console.log("User ID:", context.getters.token);
      context.commit("RegisterCoach", payload);
    },
    async loadData(context) {
      // const coach = [];
      let coachID = context.getters.UserId;

      // const token = context.getters.token;
      const coach = [];

      const response = await fetch(
        `https://http-request-ce122-default-rtdb.firebaseio.com/coachData/${coachID}.json`
      );
      const responseData = await response.json();
      if (!response.ok) {
        const error = new Error(responseData.message || "Failed to fetch");
        throw error;
      }
      for (const key in responseData) {
        const coachInfo = {
          id: key,
          name: responseData[key].name,
          hours: responseData[key].hours,
          career: responseData[key].career,
        };
        coach.unshift(coachInfo);
      }

      context.commit("setData", coach);
    },
    async sendRequest(context, payload) {
      const token = context.getters.token;
      const coachID = context.getters.UserId;
      const request = {
        email: payload.mail,
        message: payload.message,
      };
      const response = await fetch(
        `https://http-request-ce122-default-rtdb.firebaseio.com/coachData/request/${coachID}.json?auth=${token}`,
        {
          method: "POST",
          body: JSON.stringify(request),
        }
      );
      const responseData = await response.json();
      if (!payload || !payload.mail || !payload.message) {
        console.warn("Payload is missing required fields.");
        return; // Stop execution if payload is incomplete
      }

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to send request.");
      }

      console.log("Saved request ID:", responseData.name); // Firebase returns the unique ID under `.name`

      context.commit("sendRequest", payload);
    },
    async receivedRequest(context) {
      const coachID = context.getters.UserId;
      const response = await fetch(
        `https://http-request-ce122-default-rtdb.firebaseio.com/coachData/request/${coachID}.json`
      );
      const responseData = await response.json();

      if (!response.ok) {
        const error = new Error(
          response.message || "Failed to fetch requests."
        );
        throw error;
      }
      const requestInformation = [];
      for (const key in responseData) {
        const requestInfo = {
          id: key,
          email: responseData[key].email,
          message: responseData[key].message,
        };
        requestInformation.unshift(requestInfo);
      }

      context.commit("requested", requestInformation);
    },
    Logout(context) {
      localStorage.removeItem("expiration");
      localStorage.removeItem("token");
      localStorage.removeItem("UserId");
      clearTimeout(timer);
      context.commit("didLogout");
      console.log(context.getters.setLogout);

      context.commit("SetUser", {
        idToken: null,
        localId: null,
        expiresIn: null,
      });
    },
    autoLogout(context) {
      context.dispatch("Logout");
    },
  },
});

export default store;
