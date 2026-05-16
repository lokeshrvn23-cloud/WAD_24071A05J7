import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class RankServlet extends HttpServlet {

    public void doPost(HttpServletRequest request,
                       HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");

        PrintWriter out = response.getWriter();

        int marks = Integer.parseInt(request.getParameter("marks"));

        String rank;

        if(marks >= 90)
            rank = "A+ Rank";
        else if(marks >= 75)
            rank = "A Rank";
        else if(marks >= 60)
            rank = "B Rank";
        else if(marks >= 50)
            rank = "C Rank";
        else
            rank = "Fail";

        out.println("<html>");

        out.println("<head>");
        out.println("<meta charset='UTF-8'>");
        out.println("<title>Student Rank Result</title>");
        out.println("</head>");

        out.println("<body style='margin:0;"
                + "font-family:Arial;"
                + "background:#f4f4f4;'>");

        out.println("<div style='text-align:center;"
                + "padding-top:150px;'>");

        out.println("<h1>Student Rank Result</h1>");

        out.println("<h2>Marks : " + marks + "</h2>");

        out.println("<h1 style='color:green;'>Rank : " + rank + "</h1>");

        out.println("</div>");

        out.println("<footer style='position:fixed;"
                + "bottom:0;"
                + "left:0;"
                + "width:100%;"
                + "background:#1f1f1f;"
                + "color:white;"
                + "text-align:center;"
                + "padding:15px;"
                + "font-size:18px;"
                + "font-family:Arial;"
                + "font-weight:bold;"
                + "border-top:2px solid #000;'>");

        out.println("© 24071A05J7 | All Rights Reserved");

        out.println("</footer>");

        out.println("</body>");
        out.println("</html>");
    }
}